// Local test server: serves /public and the /api functions (no Netlify needed).
// Run: node dev-server.mjs   then open http://localhost:8888 and /staff
import http from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname } from "node:path";
import chat from "./netlify/functions/chat.mjs";
import messages from "./netlify/functions/messages.mjs";
import tickets from "./netlify/functions/tickets.mjs";
import reply from "./netlify/functions/reply.mjs";

const routes = { "/api/chat": chat, "/api/messages": messages, "/api/tickets": tickets, "/api/reply": reply };
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css" };
const PORT = process.env.PORT || 8888;

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const fn = routes[url.pathname];
  if (fn) {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const body = chunks.length ? Buffer.concat(chunks) : undefined;
    const r = await fn(new Request(url, { method: req.method, headers: req.headers, body: req.method === "GET" ? undefined : body }));
    res.writeHead(r.status, Object.fromEntries(r.headers));
    res.end(Buffer.from(await r.arrayBuffer()));
    return;
  }
  let p = url.pathname === "/" ? "/index.html" : url.pathname === "/staff" ? "/staff.html" : url.pathname;
  try {
    const data = await readFile(join(process.cwd(), "public", p.replace(/\.\.+/g, "")));
    res.writeHead(200, { "content-type": types[extname(p)] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404); res.end("Not found");
  }
}).listen(PORT, () => console.log(`FrontDesk AI running on http://localhost:${PORT}`));
