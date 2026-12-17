// main.ts — CLI of ARA 1041 Wind Energy Guide (English first).
//   bin/ara1041 demo [--json]
//   bin/ara1041 avaliar exemplo/sitio.json [--json]   (alias: evaluate)
//   bin/ara1041 grafico [file.svg]
//   bin/ara1041 serve [--porta 10410]
//   bin/ara1041 --version
import { readFileSync, writeFileSync } from "node:fs";
import { evaluate, WindError } from "./eolica.ts";
import { demoReport, runDemo } from "./demo.ts";
import { generateChart } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

const HELP = `ARA 1041 · Wind Energy Guide ${VERSAO}
A windy hill, three turbines and an honest estimate — all local.

Usage:
  ./bin/ara1041 demo                       offline demo (fictional site)
  ./bin/ara1041 demo --json                the same demo as JSON
  ./bin/ara1041 avaliar exemplo/sitio.json evaluate a site JSON file
  ./bin/ara1041 avaliar exemplo/sitio.json --json
  ./bin/ara1041 grafico                    print assets/grafico.svg content
  ./bin/ara1041 grafico out.svg            write the chart to out.svg
  ./bin/ara1041 serve                      web guide at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1041 --version                  version

Educational estimate only: it does not replace a wind study or a professional.
`;

function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "version") { console.log(VERSAO); return 0; }
    if (!cmd || cmd === "help" || cmd === "--help") { console.log(HELP); return 0; }
    if (cmd === "demo") {
      console.log(rest.includes("--json") ? JSON.stringify(runDemo(), null, 2) : demoReport().trimEnd());
      return 0;
    }
    if (cmd === "avaliar" || cmd === "evaluate") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) { console.error("usage: avaliar <site.json> [--json]"); return 2; }
      const input = JSON.parse(readFileSync(file, "utf8"));
      const r = evaluate(input);
      if (rest.includes("--json")) console.log(JSON.stringify(r, null, 2));
      else console.log([
        `Hub wind ${r.hubWindMs} m/s · capacity factor ${(r.capacityFactor * 100).toFixed(1)}%`,
        `Net generation ≈ ${r.netAnnualKwh} kWh/year · score ${r.score}/100 · ${r.recommendation}`,
        r.simplePaybackYears === null ? "Payback: no cost/price data" : `Annual benefit ≈ ${r.annualBenefit} · simple payback ≈ ${r.simplePaybackYears} years`,
        "Caveats: " + r.caveats.join(", "),
      ].join("\n"));
      return 0;
    }
    if (cmd === "grafico") {
      const svg = generateChart();
      if (rest[0]) writeFileSync(rest[0], svg); else process.stdout.write(svg);
      return 0;
    }
    if (cmd === "serve") {
      const i = rest.indexOf("--porta");
      servir(i >= 0 ? Number(rest[i + 1]) : PORTA_PADRAO);
      return 0;
    }
    console.error(`unknown command: ${cmd}\n\n${HELP}`);
    return 2;
  } catch (e) {
    console.error(e instanceof WindError || e instanceof SyntaxError ? `error: ${e.message}` : e);
    return 1;
  }
}
process.exitCode = main(process.argv.slice(2));
