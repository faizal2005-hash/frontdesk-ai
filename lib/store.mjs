// Storage: Netlify Blobs when deployed; in-memory when running locally.
const mem = new Map();
let blobStore;

async function store() {
  if (blobStore !== undefined) return blobStore;
  try {
    const { getStore } = await import("@netlify/blobs");
    blobStore = getStore({ name: "frontdesk", consistency: "strong" });
    await blobStore.get("ping"); // throws if Blobs isn't configured
  } catch {
    blobStore = null;
  }
  return blobStore;
}

export async function load(key, fallback) {
  const s = await store();
  if (s) {
    try {
      const v = await s.get(key, { type: "json" });
      return v ?? fallback;
    } catch { /* fall through */ }
  }
  return mem.has(key) ? structuredClone(mem.get(key)) : fallback;
}

export async function save(key, value) {
  mem.set(key, structuredClone(value));
  const s = await store();
  if (s) {
    try { await s.setJSON(key, value); } catch (e) { console.log("Blob save failed", e.message); }
  }
}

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
