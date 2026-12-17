import { evaluate } from "./eolica.ts";
import type { WindInput, WindResult } from "./eolica.ts";

// Fixed fictional demo site (reference date 2026-12-17), fully offline.
export const DEMO_INPUT: WindInput = {
  meanWindMs: 6.2, referenceHeightM: 10, hubHeightM: 24, ratedKw: 10,
  terrain: "open", lossesPct: 8, availabilityPct: 95,
  installCost: 180000, pricePerKwh: 0.95, exportPriceFactor: 0.5,
  annualConsumptionKwh: 22000, lifetimeYears: 20,
};

export function runDemo(): { input: WindInput; result: WindResult } {
  return { input: DEMO_INPUT, result: evaluate(DEMO_INPUT) };
}

export function demoReport(): string {
  const { input, result: r } = runDemo();
  const lines = [
    "ARA 1041 · Wind Energy Guide — demo (fictional site, 2026-12-17)",
    `Mean wind ${input.meanWindMs} m/s at ${input.referenceHeightM} m -> ${r.hubWindMs} m/s at the ${input.hubHeightM} m hub (open terrain)`,
    `Turbine ${input.ratedKw} kW · capacity factor ${(r.capacityFactor * 100).toFixed(1)}%`,
    `Net generation ≈ ${r.netAnnualKwh.toLocaleString("en-US")} kWh/year (${r.specificYieldKwhPerKw} kWh/kW, avg ${r.averagePowerKw} kW)`,
    `Self-consumed ${r.selfConsumedKwh.toLocaleString("en-US")} kWh · exported ${r.exportedKwh.toLocaleString("en-US")} kWh`,
    `Annual benefit ≈ ${r.annualBenefit} · simple payback ≈ ${r.simplePaybackYears} years · lifetime net ≈ ${r.lifetimeNet}`,
    `CO2 avoided ≈ ${r.co2AvoidedKgPerYear.toLocaleString("en-US")} kg/year (illustrative grid factor)`,
    `Score ${r.score}/100 · recommendation: ${r.recommendation}`,
    "Caveats: " + r.caveats.join(", "),
    "Educational estimate only — it does not replace a wind study or a professional.",
  ];
  return lines.join("\n") + "\n";
}
