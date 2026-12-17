import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createApp, PORTA_PADRAO } from "../src/servidor.ts";
import type { Server } from "node:http";

let server: Server, baseUrl: string;
before(async () => {
  server = createApp();
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const addr = server.address() as { port: number };
  baseUrl = `http://127.0.0.1:${addr.port}`;
});
after(() => server.close());

test("health endpoint", async () => {
  const r = await (await fetch(baseUrl + "/api/health")).json();
  assert.deepEqual(r, { ok: true, agente: "ara1041", porta: 10410 });
  assert.equal(PORTA_PADRAO, 10410);
});

test("demo endpoint", async () => {
  const r = await (await fetch(baseUrl + "/api/demo")).json();
  assert.equal(r.input.ratedKw, 10);
  assert.ok(r.result.netAnnualKwh > 0);
});

test("POST /api/evaluate computes and validates", async () => {
  const ok = await fetch(baseUrl + "/api/evaluate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ meanWindMs: 7, hubHeightM: 30, ratedKw: 10 }) });
  assert.equal(ok.status, 200);
  assert.ok((await ok.json()).score >= 0);
  const bad = await fetch(baseUrl + "/api/evaluate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ meanWindMs: 99 }) });
  assert.equal(bad.status, 400);
});

test("page is trilingual with selector and localStorage", async () => {
  const html = await (await fetch(baseUrl + "/")).text();
  for (const s of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "ara1041-lang", "localStorage", 'lang="en"', "Wind Energy Guide", "Guia de Energia Eólica", "Guía de Energía Eólica"])
    assert.ok(html.includes(s), `page missing: ${s}`);
});

test("unknown route is 404", async () => {
  assert.equal((await fetch(baseUrl + "/nope")).status, 404);
});
