import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { I18N } from "../src/pagina.ts";
import { execFileSync } from "node:child_process";

test("i18n dictionaries have identical key sets (en/pt/es)", () => {
  const en = Object.keys(I18N.en).sort();
  assert.deepEqual(Object.keys(I18N.pt).sort(), en);
  assert.deepEqual(Object.keys(I18N.es).sort(), en);
  assert.ok(en.length >= 35);
  for (const lang of ["en", "pt", "es"] as const)
    for (const k of en) assert.ok((I18N[lang] as Record<string, string>)[k].length > 0, `${lang}.${k} empty`);
});

test("three READMEs exist and link each other at the top", () => {
  const files = ["README.md", "README.pt-BR.md", "README.es.md"];
  for (const f of files) {
    assert.ok(existsSync(f), `${f} missing`);
    const head = readFileSync(f, "utf8").slice(0, 1200);
    for (const other of files) if (other !== f) assert.ok(head.includes(other), `${f} must link ${other} near the top`);
    assert.ok(head.includes("assets/demo.gif"), `${f} must show demo.gif at the top`);
  }
});

test("CLI --version, demo and avaliar on the example", () => {
  assert.equal(execFileSync("./bin/ara1041", ["--version"], { encoding: "utf8" }).trim(), "1.0.0");
  assert.ok(execFileSync("./bin/ara1041", ["demo"], { encoding: "utf8" }).includes("capacity factor"));
  const out = JSON.parse(execFileSync("./bin/ara1041", ["avaliar", "exemplo/sitio.json", "--json"], { encoding: "utf8" }));
  assert.ok(out.netAnnualKwh > 0 && out.recommendation);
});

test("grafico output is deterministic and matches assets/grafico.svg", () => {
  const a = execFileSync("./bin/ara1041", ["grafico"], { encoding: "utf8" });
  const b = execFileSync("./bin/ara1041", ["grafico"], { encoding: "utf8" });
  assert.equal(a, b);
  assert.equal(a, readFileSync("assets/grafico.svg", "utf8"));
});
