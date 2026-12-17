// eolica.ts — core of ARA 1041 Wind Energy Guide.
//
// Educational, deterministic estimates only: a Rayleigh wind distribution
// (Weibull k=2) is integrated against a simplified turbine power curve.
// This is NOT a wind study and does not replace anemometry, a site survey,
// structural/electrical engineering, permits or a professional assessment.

export type Terrain = "open" | "suburban" | "wooded";

export interface WindInput {
  meanWindMs: number;          // mean wind at reference height (m/s)
  referenceHeightM?: number;   // default 10
  hubHeightM: number;          // turbine hub height (m)
  ratedKw: number;             // nameplate power (kW)
  terrain?: Terrain;           // roughness class, default "open"
  lossesPct?: number;          // electrical/wake/soiling losses, default 8
  availabilityPct?: number;    // default 95
  installCost?: number;        // currency units, default 0 (unknown)
  pricePerKwh?: number;        // value of self-consumed kWh, default 0
  exportPriceFactor?: number;  // exported kWh value vs price, default 0.5
  annualConsumptionKwh?: number; // default: all generation self-consumed
  lifetimeYears?: number;      // default 20
  gridKgCo2PerKwh?: number;    // illustrative grid factor, default 0.40
}

export interface WindResult {
  hubWindMs: number;
  roughnessAlpha: number;
  capacityFactor: number;      // 0..1, gross (before losses/availability)
  grossAnnualKwh: number;
  netAnnualKwh: number;
  specificYieldKwhPerKw: number;
  averagePowerKw: number;
  selfConsumedKwh: number;
  exportedKwh: number;
  annualBenefit: number | null;
  simplePaybackYears: number | null;
  lifetimeNet: number | null;
  co2AvoidedKgPerYear: number;
  score: number;               // 0..100
  recommendation: "promising" | "marginal" | "weak" | "not-recommended";
  caveats: string[];
  monthlyKwh: number[];        // 12 values, fixed illustrative seasonality
  sensitivity: { windDeltaPct: number; netAnnualKwh: number }[];
}

export const CUT_IN_MS = 3;
export const RATED_MS = 12;
export const CUT_OUT_MS = 25;
export const ALPHA: Record<Terrain, number> = { open: 0.14, suburban: 0.22, wooded: 0.30 };
// Illustrative seasonal shape (windier in the local winter half); sums to 1.
export const SEASONAL = [0.072, 0.068, 0.074, 0.080, 0.088, 0.096, 0.100, 0.098, 0.090, 0.082, 0.076, 0.076];

export class WindError extends Error {}

function num(v: unknown, name: string, min: number, max: number): number {
  if (typeof v !== "number" || !Number.isFinite(v) || v < min || v > max)
    throw new WindError(`${name} must be a number between ${min} and ${max}`);
  return v;
}

export function validate(raw: unknown): Required<WindInput> {
  if (typeof raw !== "object" || raw === null) throw new WindError("input must be a JSON object");
  const r = raw as Record<string, unknown>;
  const terrain = (r.terrain ?? "open") as Terrain;
  if (!(terrain in ALPHA)) throw new WindError('terrain must be "open", "suburban" or "wooded"');
  return {
    meanWindMs: num(r.meanWindMs, "meanWindMs", 0.5, 20),
    referenceHeightM: num(r.referenceHeightM ?? 10, "referenceHeightM", 2, 100),
    hubHeightM: num(r.hubHeightM, "hubHeightM", 3, 200),
    ratedKw: num(r.ratedKw, "ratedKw", 0.05, 20000),
    terrain,
    lossesPct: num(r.lossesPct ?? 8, "lossesPct", 0, 60),
    availabilityPct: num(r.availabilityPct ?? 95, "availabilityPct", 50, 100),
    installCost: num(r.installCost ?? 0, "installCost", 0, 1e9),
    pricePerKwh: num(r.pricePerKwh ?? 0, "pricePerKwh", 0, 100),
    exportPriceFactor: num(r.exportPriceFactor ?? 0.5, "exportPriceFactor", 0, 1),
    annualConsumptionKwh: num(r.annualConsumptionKwh ?? 0, "annualConsumptionKwh", 0, 1e10),
    lifetimeYears: num(r.lifetimeYears ?? 20, "lifetimeYears", 1, 40),
    gridKgCo2PerKwh: num(r.gridKgCo2PerKwh ?? 0.4, "gridKgCo2PerKwh", 0, 2),
  };
}

/** Wind speed extrapolated from reference height to hub height (power law). */
export function hubWind(meanWindMs: number, refM: number, hubM: number, terrain: Terrain): number {
  return meanWindMs * Math.pow(hubM / refM, ALPHA[terrain]);
}

/** Simplified power curve as a fraction of rated power. */
export function powerFraction(v: number): number {
  if (v < CUT_IN_MS || v >= CUT_OUT_MS) return 0;
  if (v >= RATED_MS) return 1;
  return (v ** 3 - CUT_IN_MS ** 3) / (RATED_MS ** 3 - CUT_IN_MS ** 3);
}

/** Rayleigh (Weibull k=2) probability density for a given mean wind. */
export function rayleighPdf(v: number, meanMs: number): number {
  const c = meanMs / 0.886226925452758; // Gamma(1+1/2)=sqrt(pi)/2
  return (2 * v / (c * c)) * Math.exp(-((v / c) ** 2));
}

/** Gross capacity factor by deterministic numeric integration, 0..40 m/s. */
export function capacityFactor(meanHubMs: number): number {
  const step = 0.05;
  let sum = 0;
  for (let v = step / 2; v < 40; v += step) sum += powerFraction(v) * rayleighPdf(v, meanHubMs) * step;
  return Math.min(1, Math.max(0, sum));
}

const round = (x: number, d = 2) => Math.round(x * 10 ** d) / 10 ** d;

export function evaluate(raw: unknown): WindResult {
  const i = validate(raw);
  const vHub = hubWind(i.meanWindMs, i.referenceHeightM, i.hubHeightM, i.terrain);
  const cf = capacityFactor(vHub);
  const gross = i.ratedKw * 8760 * cf;
  const net = gross * (1 - i.lossesPct / 100) * (i.availabilityPct / 100);
  const self = i.annualConsumptionKwh > 0 ? Math.min(net, i.annualConsumptionKwh) : net;
  const exported = net - self;
  const hasMoney = i.installCost > 0 && i.pricePerKwh > 0;
  const benefit = hasMoney ? self * i.pricePerKwh + exported * i.pricePerKwh * i.exportPriceFactor : null;
  const payback = benefit && benefit > 0 ? i.installCost / benefit : null;
  const lifetimeNet = benefit !== null ? benefit * i.lifetimeYears - i.installCost : null;

  // Score: resource 25 + capacity factor 40 + payback 35 (neutral 17.5 if unknown).
  const resourcePts = 25 * Math.min(1, Math.max(0, (vHub - 4) / 4));
  const cfPts = 40 * Math.min(1, cf / 0.35);
  const payPts = payback === null ? 17.5 : 35 * Math.min(1, Math.max(0, (20 - payback) / 15));
  const score = Math.round(resourcePts + cfPts + payPts);

  const recommendation: WindResult["recommendation"] =
    score >= 65 && cf >= 0.18 ? "promising"
    : score >= 45 && cf >= 0.12 ? "marginal"
    : score >= 28 ? "weak" : "not-recommended";

  const caveats = ["educational-estimate", "measure-before-buying", "check-permits-and-grid"];
  if (vHub < 5) caveats.push("low-wind-resource");
  if (i.terrain !== "open") caveats.push("obstacles-turbulence");
  if (payback !== null && payback > i.lifetimeYears) caveats.push("payback-beyond-lifetime");
  if (!hasMoney) caveats.push("no-cost-data");

  const sensitivity = [-20, -10, 10, 20].map((d) => {
    const cfD = capacityFactor(vHub * (1 + d / 100));
    return { windDeltaPct: d, netAnnualKwh: round(i.ratedKw * 8760 * cfD * (1 - i.lossesPct / 100) * (i.availabilityPct / 100), 0) };
  });

  return {
    hubWindMs: round(vHub), roughnessAlpha: ALPHA[i.terrain],
    capacityFactor: round(cf, 4),
    grossAnnualKwh: round(gross, 0), netAnnualKwh: round(net, 0),
    specificYieldKwhPerKw: round(net / i.ratedKw, 0),
    averagePowerKw: round(net / 8760, 3),
    selfConsumedKwh: round(self, 0), exportedKwh: round(exported, 0),
    annualBenefit: benefit === null ? null : round(benefit),
    simplePaybackYears: payback === null ? null : round(payback, 1),
    lifetimeNet: lifetimeNet === null ? null : round(lifetimeNet),
    co2AvoidedKgPerYear: round(net * i.gridKgCo2PerKwh, 0),
    score, recommendation, caveats,
    monthlyKwh: SEASONAL.map((f) => round(net * f, 0)),
    sensitivity,
  };
}
