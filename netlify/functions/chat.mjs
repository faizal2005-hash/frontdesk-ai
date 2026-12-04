import { decide } from "../../lib/brain.mjs";
import { cleanId, newId, getSession, saveSession, getTickets, saveTickets, json } from "../../lib/store.mjs";

export default async (req) => {
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  let body = {};
  try { body = await req.json(); } catch {}
  const sessionId = cleanId(body.sessionId);
  const text = String(body.message || "").slice(0, 1000).trim();
  if (!sessionId) return json({ error: "sessionId required" }, 400);
  if (!text) return json({ error: "message required" }, 400);

  const session = await getSession(sessionId);
  const now = new Date().toISOString();
  session.messages.push({ id: newId(), role: "patient", text, ts: now });

  const d = await decide(text, session);
  const tickets = await getTickets();
  let ticket = null;

  if (d.ticket) {
    ticket = {
      id: "T-" + (1001 + tickets.length),
      sessionId,
      status: d.ticket.status,
      type: d.ticket.type,
      question: text,
      phone: null,
      createdAt: now,
      updatedAt: now,
    };
    tickets.push(ticket);
    session.openTicketId = ticket.id;
  }
  if (d.attachPhone && session.openTicketId) {
    const t = tickets.find((x) => x.id === session.openTicketId);
    if (t) { t.phone = d.attachPhone; t.updatedAt = now; }
  }
  if (d.ticket || d.attachPhone) await saveTickets(tickets);

  session.offer = d.offer || null;
  const reply = { id: newId(), role: "bot", text: d.text, ts: new Date().toISOString() };
  if (d.label) reply.label = d.label;
  if (d.kind) reply.kind = d.kind;
  if (ticket) reply.ticket = { id: ticket.id, status: ticket.status };
  session.messages.push(reply);
  await saveSession(session);

  return json({ reply, ticket, messages: session.messages });
};

export const config = { path: "/api/chat" };
