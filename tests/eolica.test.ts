import { test } from "node:test";
import assert from "node:assert/strict";
import { evaluate, capacityFactor, hubWind, powerFraction, WindError, SEASONAL } from "../src/eolica.ts";
import { runDemo } from "../src/demo.ts";

const base = { meanWindMs: 6.2, hubHeightM: 24, ratedKw: 10, installCost: 180000, pricePerKwh: 0.95, annualConsumptionKwh: 22000 };

test("power curve: cut-in, rated, cut-out", () => {
  assert.equal(powerFraction(2.9), 0);
  assert.ok(powerFraction(8) > 0.25 && powerFraction(8) < 0.4);
  assert.equal(powerFraction(12), 1);
  assert.equal(powerFraction(25), 0);
});

test("hub wind rises with height and roughness", () => {
  assert.ok(hubWind(6, 10, 30, "open") > 6);
  assert.ok(hubWind(6, 10, 30, "wooded") > hubWind(6, 10, 30, "open"));
  assert.equal(hubWind(6, 10, 10, "open"), 6);
});

test("capacity factor grows with wind and stays in 0..1", () => {
  const lo = capacityFactor(4), mid = capacityFactor(7), hi = capacityFactor(10);
  assert.ok(lo < mid && mid < hi && hi < 1 && lo > 0);
});

test("demo is deterministic and plausible", () => {
  const a = runDemo(), b = runDemo();
  assert.deepEqual(a, b);
  assert.ok(a.result.netAnnualKwh > 15000 && a.result.netAnnualKwh < 40000);
  assert.ok(a.result.capacityFactor > 0.15 && a.result.capacityFactor < 0.45);
  assert.equal(a.result.monthlyKwh.length, 12);
});

test("seasonal factors sum to 1", () => {
  assert.ok(Math.abs(SEASONAL.reduce((s, x) => s + x, 0) - 1) < 1e-9);
});

test("payback and benefit arithmetic", () => {
  const r = evaluate(base);
  assert.ok(r.annualBenefit !== null && r.simplePaybackYears !== null);
  assert.ok(Math.abs(r.simplePaybackYears! - 180000 / r.annualBenefit!) < 0.15);
  assert.ok(r.selfConsumedKwh + r.exportedKwh >= r.netAnnualKwh - 2);
});

test("no money data -> null payback + caveat", () => {
  const r = evaluate({ meanWindMs: 7, hubHeightM: 20, ratedKw: 5 });
  assert.equal(r.simplePaybackYears, null);
  assert.ok(r.caveats.includes("no-cost-data"));
});

test("weak site is not recommended; strong site scores higher", () => {
  const weak = evaluate({ meanWindMs: 3.5, hubHeightM: 12, ratedKw: 3, installCost: 90000, pricePerKwh: 0.8 });
  const strong = evaluate({ meanWindMs: 8.5, hubHeightM: 40, ratedKw: 20, installCost: 300000, pricePerKwh: 0.95 });
  assert.ok(strong.score > weak.score);
  assert.ok(["weak", "not-recommended"].includes(weak.recommendation));
  assert.ok(weak.caveats.includes("low-wind-resource"));
});

test("sensitivity is monotonic in wind", () => {
  const s = evaluate(base).sensitivity;
  assert.ok(s[0].netAnnualKwh < s[1].netAnnualKwh && s[2].netAnnualKwh < s[3].netAnnualKwh);
});

test("invalid input throws WindError", () => {
  assert.throws(() => evaluate({ meanWindMs: 99, hubHeightM: 20, ratedKw: 5 }), WindError);
  assert.throws(() => evaluate({ meanWindMs: 6, hubHeightM: 20, ratedKw: 5, terrain: "moon" }), WindError);
  assert.throws(() => evaluate(null), WindError);
});
