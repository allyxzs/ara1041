# ARA 1041 · Wind Energy Guide

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="ARA 1041 logo">

> A windy hill, three turbines and an honest estimate — practical wind decisions, entirely on your machine.

ARA 1041 helps you judge whether a small wind turbine makes sense at a site:
you walk a decision trail — **site → turbine → money** — and get an
educational estimate of annual generation, capacity factor, simple payback
and a 0–100 score with explicit caveats. The interface is trilingual
(English by default, Português, Español) with a visible selector and a saved
preference. Everything runs locally and privately: no cloud, no telemetry,
no external network, zero dependencies.

![print](assets/print.png)

## What it does

- Extrapolates mean wind from the reference height to the hub height
  (power law, roughness by terrain: open / suburban / wooded).
- Computes the gross **capacity factor** by integrating a Rayleigh wind
  distribution (Weibull k = 2) against a simplified power curve
  (cut-in 3 m/s, rated 12 m/s, cut-out 25 m/s).
- Estimates **net annual generation** after losses and availability,
  specific yield (kWh/kW) and average power.
- Splits generation into self-consumed vs. exported energy, values the
  annual benefit, **simple payback** and lifetime net.
- Shows illustrative CO₂ avoided, a month-by-month shape, sensitivity to a
  ±10 %/±20 % wind error, a 0–100 score and a recommendation with caveats.

![chart](assets/grafico.svg)

## Demo (real output, fictional site)

```console
$ ./bin/ara1041 demo
ARA 1041 · Wind Energy Guide — demo (fictional site, 2026-12-17)
Mean wind 6.2 m/s at 10 m -> 7.01 m/s at the 24 m hub (open terrain)
Turbine 10 kW · capacity factor 29.3%
Net generation ≈ 22,463 kWh/year (2246 kWh/kW, avg 2.564 kW)
Self-consumed 22,000 kWh · exported 463 kWh
Annual benefit ≈ 21119.8 · simple payback ≈ 8.5 years · lifetime net ≈ 242396.08
CO2 avoided ≈ 8,985 kg/year (illustrative grid factor)
Score 79/100 · recommendation: promising
Caveats: educational-estimate, measure-before-buying, check-permits-and-grid
Educational estimate only — it does not replace a wind study or a professional.
```

## How to run

Requires Node.js 22+ (native TypeScript type stripping). Zero dependencies.

```bash
./bin/ara1041 demo                          # offline demo
./bin/ara1041 avaliar exemplo/sitio.json    # evaluate a site JSON
./bin/ara1041 avaliar exemplo/sitio.json --json
./bin/ara1041 grafico                       # deterministic chart (SVG)
./bin/ara1041 serve                         # web guide
./bin/ara1041 --version
make test                                   # test suite
make check                                  # tests + chart diff + demo + example
```

The web guide opens at <http://127.0.0.1:10410/> — a dark windy-hill
dashboard in teal where the turbines spin faster as you raise the wind
slider, and every result updates live. Use the EN/PT/ES selector at the
top; your choice is saved in `localStorage`.

Site JSON fields: `meanWindMs`, `hubHeightM`, `ratedKw` (required) and
optional `referenceHeightM`, `terrain`, `lossesPct`, `availabilityPct`,
`installCost`, `pricePerKwh`, `exportPriceFactor`, `annualConsumptionKwh`,
`lifetimeYears`, `gridKgCo2PerKwh`. See `exemplo/sitio.json`.

## API (local only, 127.0.0.1:10410)

| Route | Description |
|---|---|
| `GET /` | Trilingual web guide (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1041","porta":10410}` |
| `GET /api/demo` | Demo input + result as JSON |
| `POST /api/evaluate` | Site JSON → full estimate (alias: `/api/avaliar`) |

## Tests

```bash
node --test tests/*.test.ts   # or: make test
```

The suite covers the power curve, hub-height extrapolation, capacity
factor, payback arithmetic, validation, the HTTP API, the trilingual page
(equal i18n key sets in EN/PT/ES, selector, saved preference) and that the
three READMEs exist and link each other.

## Privacy

Local and private by design: the server binds only to `127.0.0.1`, there is
no CDN, no telemetry and no external request. Your site and cost data never
leave your computer.

## Honest limits

This is an **educational estimate** from a simplified model (Rayleigh
distribution, generic power curve, illustrative seasonality and grid CO₂
factor, simple payback without financing, maintenance or price escalation).
It does **not** replace a wind study, on-site anemometry, structural or
electrical engineering, permits, grid-connection approval, or a qualified
professional. Measure the wind before buying any turbine — small errors in
mean wind change generation a lot, as the sensitivity table shows.

## License

MIT © 2026 allyxzs. Part of the ARA family of local, private agents.
