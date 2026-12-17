import { createServer } from "node:http";
import type { Server } from "node:http";
import { evaluate, WindError } from "./eolica.ts";
import { runDemo } from "./demo.ts";
import { renderPage } from "./pagina.ts";

export const PORTA_PADRAO = 10410;
export const VERSAO = "1.0.0";

function json(res: import("node:http").ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

export function createApp(): Server {
  return createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    if (req.method === "GET" && url.pathname === "/") {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end(renderPage());
    } else if (req.method === "GET" && url.pathname === "/api/health") {
      json(res, 200, { ok: true, agente: "ara1041", porta: PORTA_PADRAO });
    } else if (req.method === "GET" && url.pathname === "/api/demo") {
      json(res, 200, runDemo());
    } else if (req.method === "POST" && (url.pathname === "/api/evaluate" || url.pathname === "/api/avaliar")) {
      let data = "";
      req.on("data", (c) => { data += c; if (data.length > 65536) req.destroy(); });
      req.on("end", () => {
        try { json(res, 200, evaluate(JSON.parse(data || "{}"))); }
        catch (e) { json(res, 400, { ok: false, error: e instanceof WindError || e instanceof SyntaxError ? e.message : "invalid input" }); }
      });
    } else json(res, 404, { ok: false, error: "not found" });
  });
}

export function servir(porta = PORTA_PADRAO): Server {
  const s = createApp();
  s.listen(porta, "127.0.0.1", () => console.log(`ARA 1041 Wind Energy Guide at http://127.0.0.1:${porta}/`));
  return s;
}
