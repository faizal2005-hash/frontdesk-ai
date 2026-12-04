// Storage: Netlify Blobs when deployed; in-memory only when running locally.
// A fresh store is opened on every call, so one failed connection never sticks.
const mem = new Map();
let lastError = null;
const onNetlify = Boolean(process.env.NETLIFY || process.env.SITE_ID || process.env.NETLIFY_BLOBS_CONTEXT);

async function openStore() {
  try {
    const { getStore } = await import("@netlify/blobs");
    try {
      return getStore({ name: "frontdesk", consistency: "strong" });
    } catch {
      return getStore("frontdesk"); // fall back to default consistency
    }
  } catch (e) {
    lastError = e.message;
    return null;
  }
}

export async function load(key, fallback) {
  for (let attempt = 0; attempt < 2; attempt++) {
    const s = await openStore();
    if (!s) break;
    try {
      const v = await s.get(key, { type: "json" });
      lastError = null;
      return v ?? fallback;
    } catch (e) {
      lastError = e.message;
    }
  }
  if (onNetlify) console.log("Blobs read failed:", lastError);
  return mem.has(key) ? structuredClone(mem.get(key)) : fallback;
}

export async function save(key, value) {
  mem.set(key, structuredClone(value));
  for (let attempt = 0; attempt < 2; attempt++) {
    const s = await openStore();
    if (!s) break;
    try {
      await s.setJSON(key, value);
      lastError = null;
      return;
    } catch (e) {
      lastError = e.message;
    }
  }
  if (onNetlify) console.log("Blobs save failed:", lastError);
}

export const storageStatus = () => (lastError ? "error: " + lastError : "ok");

export const cleanId = (s) => String(s || "").replace(/[^a-zA-Z0-9-]/g, "").slice(0, 64);
export const newId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

export async function getSession(id) {
  return load("session-" + id, { id, messages: [], offer: null, openTicketId: null });
}
export const saveSession = (s) => save("session-" + s.id, s);
export const getTickets = () => load("tickets", []);
export const saveTickets = (t) => save("tickets", t);

export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}
