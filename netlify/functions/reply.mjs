import { getTickets, saveTickets, getSession, saveSession, newId, json } from "../../lib/store.mjs";

// POST /api/reply  { ticketId, text }            -> staff reply, status becomes "answered"
// POST /api/reply  { ticketId, status: "closed" } -> change status only
export default async (req) => {
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  let body = {};
  try { body = await req.json(); } catch {}
  const tickets = await getTickets();
  const t = tickets.find((x) => x.id === body.ticketId);
  if (!t) return json({ error: "Ticket not found" }, 404);

  const now = new Date().toISOString();
  const text = String(body.text || "").slice(0, 2000).trim();
  const allowed = ["needs human", "urgent", "answered", "closed"];

  if (text) {
    const s = await getSession(t.sessionId);
    s.messages.push({ id: newId(), role: "staff", text, ts: now, ticketId: t.id });
    if (s.openTicketId === t.id && body.status === "closed") s.openTicketId = null;
    await saveSession(s);
    t.status = allowed.includes(body.status) ? body.status : "answered";
    t.lastReply = text;
  } else if (allowed.includes(body.status)) {
    t.status = body.status;
  } else {
    return json({ error: "Type a reply or choose a status" }, 400);
  }
  t.updatedAt = now;
  await saveTickets(tickets);
  return json({ ticket: t });
};

export const config = { path: "/api/reply" };
