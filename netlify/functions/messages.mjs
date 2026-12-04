import { cleanId, getSession, json } from "../../lib/store.mjs";

export default async (req) => {
  const sessionId = cleanId(new URL(req.url).searchParams.get("session"));
  if (!sessionId) return json({ error: "session required" }, 400);
  const session = await getSession(sessionId);
  return json({ messages: session.messages });
};

export const config = { path: "/api/messages" };
