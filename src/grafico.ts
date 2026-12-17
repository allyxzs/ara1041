import { runDemo } from "./demo.ts";

// Deterministic SVG: monthly generation of the demo site (own code output).
export function generateChart(): string {
  const { result } = runDemo();
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const W = 920, H = 420, base = 340, max = Math.max(...result.monthlyKwh);
  const bars = result.monthlyKwh.map((v, idx) => {
    const h = Math.round((v / max) * 240);
    const x = 70 + idx * 70;
    return `<rect x="${x}" y="${base - h}" width="44" height="${h}" rx="8" fill="url(#g)"/><text x="${x + 22}" y="${base + 24}" text-anchor="middle" font-size="13" fill="#9fd8d2">${months[idx]}</text><text x="${x + 22}" y="${base - h - 8}" text-anchor="middle" font-size="12" fill="#e6fffb">${v}</text>`;
  }).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs><linearGradient id="g" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#0d9488"/><stop offset="1" stop-color="#2dd4bf"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="#06231f"/>
<text x="46" y="52" font-family="sans-serif" font-size="26" font-weight="700" fill="#ecfdf5">ARA 1041 · Estimated monthly generation (kWh)</text>
<text x="46" y="80" font-family="sans-serif" font-size="15" fill="#9fd8d2">Demo site: 10 kW turbine, ${result.netAnnualKwh} kWh/year net, capacity factor ${(result.capacityFactor * 100).toFixed(1)}% — educational estimate</text>
<line x1="46" y1="${base}" x2="${W - 30}" y2="${base}" stroke="#134e4a" stroke-width="2"/>
${bars}
</svg>
`;
}
