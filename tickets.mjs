import { getTickets, getSession, json } from "../../lib/store.mjs";

// GET /api/tickets — all tickets, newest first, each with its patient's chat
export default async () => {
  const tickets = await getTickets();
  const out = [];
  for (const t of [...tickets].reverse()) {
    const s = await getSession(t.sessionId);
    out.push({ ...t, conversation: s.messages.slice(-20) });
  }
  return json({ tickets: out, ai: Boolean(process.env.ANTHROPIC_API_KEY || process.env.OPENAI_API_KEY) });
};

export const config = { path: "/api/tickets" };
