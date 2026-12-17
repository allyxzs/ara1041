// pagina.ts — trilingual page (EN default, PT, ES), windy-hill dark premium UI.
export const I18N = {
  en: {
    title: "Wind Energy Guide", subtitle: "Walk the decision trail: site, turbine, money — then read an honest estimate.",
    badge: "ARA 1041 · local & private", step1: "1 · The site", step2: "2 · The turbine", step3: "3 · The money",
    meanWind: "Mean wind at 10 m (m/s)", terrain: "Terrain", open: "Open field", suburban: "Suburban / obstacles", wooded: "Wooded / rough",
    hubHeight: "Hub height (m)", rated: "Rated power (kW)", losses: "Losses (%)", availability: "Availability (%)",
    cost: "Installed cost", price: "Price per kWh", consumption: "Annual consumption (kWh)", lifetime: "Lifetime (years)",
    resultTitle: "Your estimate", netYear: "Net generation / year", capacityFactor: "Capacity factor", hubWind: "Wind at hub",
    score: "Score", payback: "Simple payback", benefit: "Annual benefit", co2: "CO₂ avoided / year", years: "years",
    monthly: "Month by month (kWh)", sensitivity: "If the wind estimate is off…", recommendation: "Recommendation",
    "rec-promising": "Promising — worth measuring properly before buying.",
    "rec-marginal": "Marginal — measure the wind for a year before deciding.",
    "rec-weak": "Weak — a taller mast or another site may change the picture.",
    "rec-not-recommended": "Not recommended here — solar or efficiency may serve you better.",
    "caveat-educational-estimate": "Educational estimate from a simplified model.",
    "caveat-measure-before-buying": "Measure wind on site before buying any turbine.",
    "caveat-check-permits-and-grid": "Check permits, noise rules and grid connection first.",
    "caveat-low-wind-resource": "Low wind resource: small errors change everything.",
    "caveat-obstacles-turbulence": "Obstacles create turbulence that wears turbines out.",
    "caveat-payback-beyond-lifetime": "Payback exceeds the assumed lifetime.",
    "caveat-no-cost-data": "No cost/price data: payback not computed.",
    disclaimer: "Honest limits: this guide is educational. It does not replace a wind study, anemometry, structural or electrical engineering, permits, or a qualified professional.",
    footer: "Runs only on this machine (127.0.0.1). No data leaves your computer.",
    windNote: "Turbines spin faster as you raise the wind slider.",
  },
  pt: {
    title: "Guia de Energia Eólica", subtitle: "Percorra a trilha de decisão: local, turbina, dinheiro — e leia uma estimativa honesta.",
    badge: "ARA 1041 · local e privado", step1: "1 · O local", step2: "2 · A turbina", step3: "3 · O dinheiro",
    meanWind: "Vento médio a 10 m (m/s)", terrain: "Terreno", open: "Campo aberto", suburban: "Suburbano / obstáculos", wooded: "Arborizado / rugoso",
    hubHeight: "Altura do cubo (m)", rated: "Potência nominal (kW)", losses: "Perdas (%)", availability: "Disponibilidade (%)",
    cost: "Custo instalado", price: "Preço por kWh", consumption: "Consumo anual (kWh)", lifetime: "Vida útil (anos)",
    resultTitle: "Sua estimativa", netYear: "Geração líquida / ano", capacityFactor: "Fator de capacidade", hubWind: "Vento no cubo",
    score: "Pontuação", payback: "Retorno simples", benefit: "Benefício anual", co2: "CO₂ evitado / ano", years: "anos",
    monthly: "Mês a mês (kWh)", sensitivity: "Se a estimativa de vento errar…", recommendation: "Recomendação",
    "rec-promising": "Promissor — vale medir direito antes de comprar.",
    "rec-marginal": "Marginal — meça o vento por um ano antes de decidir.",
    "rec-weak": "Fraco — um mastro mais alto ou outro local pode mudar o quadro.",
    "rec-not-recommended": "Não recomendado aqui — solar ou eficiência podem servir melhor.",
    "caveat-educational-estimate": "Estimativa educacional de um modelo simplificado.",
    "caveat-measure-before-buying": "Meça o vento no local antes de comprar qualquer turbina.",
    "caveat-check-permits-and-grid": "Verifique licenças, regras de ruído e conexão à rede antes.",
    "caveat-low-wind-resource": "Recurso de vento baixo: erros pequenos mudam tudo.",
    "caveat-obstacles-turbulence": "Obstáculos criam turbulência que desgasta turbinas.",
    "caveat-payback-beyond-lifetime": "O retorno passa da vida útil assumida.",
    "caveat-no-cost-data": "Sem custo/preço: retorno não calculado.",
    disclaimer: "Limites honestos: este guia é educacional. Não substitui estudo de vento, anemometria, engenharia estrutural ou elétrica, licenças nem um profissional qualificado.",
    footer: "Roda só nesta máquina (127.0.0.1). Nenhum dado sai do seu computador.",
    windNote: "As turbinas giram mais rápido conforme você sobe o vento.",
  },
  es: {
    title: "Guía de Energía Eólica", subtitle: "Recorre la ruta de decisión: sitio, turbina, dinero — y lee una estimación honesta.",
    badge: "ARA 1041 · local y privado", step1: "1 · El sitio", step2: "2 · La turbina", step3: "3 · El dinero",
    meanWind: "Viento medio a 10 m (m/s)", terrain: "Terreno", open: "Campo abierto", suburban: "Suburbano / obstáculos", wooded: "Arbolado / rugoso",
    hubHeight: "Altura del buje (m)", rated: "Potencia nominal (kW)", losses: "Pérdidas (%)", availability: "Disponibilidad (%)",
    cost: "Costo instalado", price: "Precio por kWh", consumption: "Consumo anual (kWh)", lifetime: "Vida útil (años)",
    resultTitle: "Tu estimación", netYear: "Generación neta / año", capacityFactor: "Factor de capacidad", hubWind: "Viento en el buje",
    score: "Puntuación", payback: "Retorno simple", benefit: "Beneficio anual", co2: "CO₂ evitado / año", years: "años",
    monthly: "Mes a mes (kWh)", sensitivity: "Si la estimación de viento falla…", recommendation: "Recomendación",
    "rec-promising": "Prometedor — vale la pena medir bien antes de comprar.",
    "rec-marginal": "Marginal — mide el viento durante un año antes de decidir.",
    "rec-weak": "Débil — un mástil más alto u otro sitio puede cambiar el panorama.",
    "rec-not-recommended": "No recomendado aquí — la solar o la eficiencia pueden servirte mejor.",
    "caveat-educational-estimate": "Estimación educativa de un modelo simplificado.",
    "caveat-measure-before-buying": "Mide el viento en el sitio antes de comprar cualquier turbina.",
    "caveat-check-permits-and-grid": "Revisa permisos, normas de ruido y conexión a la red antes.",
    "caveat-low-wind-resource": "Recurso de viento bajo: errores pequeños lo cambian todo.",
    "caveat-obstacles-turbulence": "Los obstáculos crean turbulencia que desgasta las turbinas.",
    "caveat-payback-beyond-lifetime": "El retorno supera la vida útil supuesta.",
    "caveat-no-cost-data": "Sin costo/precio: retorno no calculado.",
    disclaimer: "Límites honestos: esta guía es educativa. No sustituye un estudio de viento, anemometría, ingeniería estructural o eléctrica, permisos ni a un profesional cualificado.",
    footer: "Funciona solo en esta máquina (127.0.0.1). Ningún dato sale de tu computadora.",
    windNote: "Las turbinas giran más rápido al subir el viento.",
  },
} as const;

export function renderPage(): string {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1041 · Wind Energy Guide</title><style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;color:#ecfdf5;background:radial-gradient(1100px 520px at 85% -10%,#115e59 0,transparent 55%),linear-gradient(180deg,#041815,#06231f 55%,#03110e);min-height:100vh}
.wrap{max-width:1180px;margin:auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start;justify-content:space-between}
.badge{display:inline-block;padding:6px 14px;border:1px solid #2dd4bf66;border-radius:999px;color:#5eead4;font-size:13px;background:#0f766e22}
h1{font-size:clamp(34px,6vw,58px);margin:10px 0 6px;letter-spacing:-.02em}h1 span{color:#2dd4bf}
.sub{color:#a7d8d2;max-width:640px;font-size:17px;line-height:1.5}
.langs{display:flex;gap:6px;background:#ffffff10;border:1px solid #ffffff22;border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:#c8f5ef;padding:8px 16px;border-radius:999px;cursor:pointer;font-weight:700}
.langs button.on{background:#2dd4bf;color:#04211c}
.hill{position:relative;margin:18px 0;border-radius:28px;overflow:hidden;border:1px solid #2dd4bf33;background:linear-gradient(180deg,#07332e,#052019);min-height:230px}
.hill svg{display:block;width:100%;height:auto}
.blades{transform-origin:center;transform-box:fill-box;animation:spin 3s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.windnote{position:absolute;left:18px;bottom:12px;color:#99e9df;font-size:13px;background:#00000055;padding:5px 12px;border-radius:999px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:16px}
.card{background:#ffffff0d;border:1px solid #ffffff1f;border-radius:24px;padding:20px;backdrop-filter:blur(8px)}
.card h2{margin:0 0 14px;font-size:19px;color:#5eead4}
label{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:14px;color:#c8f5ef;margin-top:14px}
label b{color:#fff}input[type=range]{width:100%;accent-color:#2dd4bf;height:28px}
select{width:100%;padding:10px;border-radius:12px;background:#07332e;color:#ecfdf5;border:1px solid #2dd4bf55;margin-top:6px}
.results{margin-top:16px}.big{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(170px,100%),1fr));gap:14px}
.metric{background:linear-gradient(160deg,#0f766e33,#ffffff08);border:1px solid #2dd4bf33;border-radius:20px;padding:16px}
.metric small{color:#99e9df;display:block;min-height:32px}.metric strong{font-size:clamp(24px,4vw,36px);display:block;margin-top:4px}
.rec{font-size:18px;line-height:1.5;background:#2dd4bf1a;border-left:5px solid #2dd4bf;border-radius:14px;padding:14px 16px;margin:16px 0}
.bars{display:flex;align-items:flex-end;gap:6px;height:130px;margin-top:10px}
.bar{flex:1;background:linear-gradient(180deg,#2dd4bf,#0d9488);border-radius:8px 8px 3px 3px;min-height:4px}
ul{color:#c8f5ef;line-height:1.65;padding-left:20px}.disc{color:#fde68a;background:#f59e0b14;border:1px solid #f59e0b44;border-radius:16px;padding:14px 16px;line-height:1.55}
footer{color:#7fb8b1;font-size:13px;margin-top:18px}
</style></head><body><div class="wrap">
<header><div><span class="badge" data-i18n="badge"></span><h1>ARA 1041 · <span data-i18n="title"></span></h1><p class="sub" data-i18n="subtitle"></p></div>
<nav class="langs" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>

<section class="hill" aria-hidden="true"><svg viewBox="0 0 1180 260">
<path d="M0 210 Q 300 110 620 175 T 1180 150 V260 H0 Z" fill="#0a3d34"/>
<path d="M0 238 Q 360 165 760 215 T 1180 205 V260 H0 Z" fill="#062a23"/>
<g stroke="#99f6e4" stroke-width="3" fill="none" opacity=".55"><path d="M60 60 q90-22 180 0"/><path d="M120 92 q90-22 180 0"/><path d="M760 48 q90-22 180 0"/></g>
${[300, 590, 880].map((x, i) => `<g><line x1="${x}" y1="${205 - i * 8}" x2="${x}" y2="${95 - i * 6}" stroke="#ccfbf1" stroke-width="6" stroke-linecap="round"/><g class="blades"><path d="M${x} ${95 - i * 6} l10-52 l8 52 Z M${x} ${95 - i * 6} l48 24 l-56 8 Z M${x} ${95 - i * 6} l-48 24 l56 8 Z" fill="#5eead4"/></g><circle cx="${x}" cy="${95 - i * 6}" r="7" fill="#ecfdf5"/></g>`).join("")}
</svg><span class="windnote" data-i18n="windNote"></span></section>

<div class="grid">
<section class="card"><h2 data-i18n="step1"></h2>
<label><span data-i18n="meanWind"></span><b id="v-meanWindMs"></b></label><input id="meanWindMs" type="range" min="2" max="12" step="0.1" value="6.2">
<label><span data-i18n="hubHeight"></span><b id="v-hubHeightM"></b></label><input id="hubHeightM" type="range" min="6" max="60" step="1" value="24">
<label><span data-i18n="terrain"></span></label><select id="terrain"><option value="open" data-i18n="open"></option><option value="suburban" data-i18n="suburban"></option><option value="wooded" data-i18n="wooded"></option></select></section>

<section class="card"><h2 data-i18n="step2"></h2>
<label><span data-i18n="rated"></span><b id="v-ratedKw"></b></label><input id="ratedKw" type="range" min="0.5" max="50" step="0.5" value="10">
<label><span data-i18n="losses"></span><b id="v-lossesPct"></b></label><input id="lossesPct" type="range" min="0" max="30" step="1" value="8">
<label><span data-i18n="availability"></span><b id="v-availabilityPct"></b></label><input id="availabilityPct" type="range" min="80" max="100" step="1" value="95"></section>

<section class="card"><h2 data-i18n="step3"></h2>
<label><span data-i18n="cost"></span><b id="v-installCost"></b></label><input id="installCost" type="range" min="0" max="500000" step="5000" value="180000">
<label><span data-i18n="price"></span><b id="v-pricePerKwh"></b></label><input id="pricePerKwh" type="range" min="0" max="2" step="0.05" value="0.95">
<label><span data-i18n="consumption"></span><b id="v-annualConsumptionKwh"></b></label><input id="annualConsumptionKwh" type="range" min="0" max="60000" step="1000" value="22000">
<label><span data-i18n="lifetime"></span><b id="v-lifetimeYears"></b></label><input id="lifetimeYears" type="range" min="5" max="30" step="1" value="20"></section>
</div>

<section class="card results"><h2 data-i18n="resultTitle"></h2>
<div class="big">
<div class="metric"><small data-i18n="netYear"></small><strong id="r-net">–</strong></div>
<div class="metric"><small data-i18n="capacityFactor"></small><strong id="r-cf">–</strong></div>
<div class="metric"><small data-i18n="hubWind"></small><strong id="r-hub">–</strong></div>
<div class="metric"><small data-i18n="score"></small><strong id="r-score">–</strong></div>
<div class="metric"><small data-i18n="payback"></small><strong id="r-pay">–</strong></div>
<div class="metric"><small data-i18n="benefit"></small><strong id="r-benefit">–</strong></div>
<div class="metric"><small data-i18n="co2"></small><strong id="r-co2">–</strong></div>
</div>
<p class="rec"><b data-i18n="recommendation"></b>: <span id="r-rec"></span></p>
<h2 data-i18n="monthly"></h2><div class="bars" id="bars"></div>
<h2 data-i18n="sensitivity"></h2><ul id="sens"></ul>
<ul id="caveats"></ul>
<p class="disc" data-i18n="disclaimer"></p></section>
<footer data-i18n="footer"></footer></div>
<script>
const I18N=${JSON.stringify(I18N)};
let lang=localStorage.getItem("ara1041-lang")||"en"; if(!I18N[lang])lang="en";
let last=null;
const $=id=>document.getElementById(id);
const FIELDS=["meanWindMs","hubHeightM","ratedKw","lossesPct","availabilityPct","installCost","pricePerKwh","annualConsumptionKwh","lifetimeYears"];
function fmt(n,d){return new Intl.NumberFormat(lang==="pt"?"pt-BR":lang,{maximumFractionDigits:d||0}).format(n)}
function applyLang(){
 document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=I18N[lang][el.dataset.i18n]||el.dataset.i18n});
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 document.title="ARA 1041 · "+I18N[lang].title; render();
}
function render(){
 FIELDS.forEach(f=>{$("v-"+f).textContent=fmt(parseFloat($(f).value), f==="pricePerKwh"?2:1)});
 const spin=Math.max(.5, 14-parseFloat($("meanWindMs").value));
 document.querySelectorAll(".blades").forEach(b=>b.style.animationDuration=spin+"s");
 if(!last)return; const t=I18N[lang];
 $("r-net").textContent=fmt(last.netAnnualKwh)+" kWh";
 $("r-cf").textContent=fmt(last.capacityFactor*100,1)+"%";
 $("r-hub").textContent=fmt(last.hubWindMs,1)+" m/s";
 $("r-score").textContent=last.score+"/100";
 $("r-pay").textContent=last.simplePaybackYears===null?"–":fmt(last.simplePaybackYears,1)+" "+t.years;
 $("r-benefit").textContent=last.annualBenefit===null?"–":fmt(last.annualBenefit);
 $("r-co2").textContent=fmt(last.co2AvoidedKgPerYear)+" kg";
 $("r-rec").textContent=t["rec-"+last.recommendation];
 const max=Math.max.apply(null,last.monthlyKwh);
 $("bars").innerHTML=last.monthlyKwh.map(v=>'<div class="bar" title="'+fmt(v)+' kWh" style="height:'+Math.max(4,Math.round(v/max*100))+'%"></div>').join("");
 $("sens").innerHTML=last.sensitivity.map(s=>"<li>"+(s.windDeltaPct>0?"+":"")+s.windDeltaPct+"% → "+fmt(s.netAnnualKwh)+" kWh</li>").join("");
 $("caveats").innerHTML=last.caveats.map(c=>"<li>"+(t["caveat-"+c]||c)+"</li>").join("");
}
let timer=null;
async function update(){
 const body={terrain:$("terrain").value,referenceHeightM:10,exportPriceFactor:0.5};
 FIELDS.forEach(f=>body[f]=parseFloat($(f).value));
 try{const r=await fetch("/api/evaluate",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)});
 if(r.ok){last=await r.json();render();}}catch(e){}
}
function queue(){render();clearTimeout(timer);timer=setTimeout(update,120)}
FIELDS.forEach(f=>$(f).addEventListener("input",queue));
$("terrain").addEventListener("change",queue);
document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>{lang=b.dataset.lang;localStorage.setItem("ara1041-lang",lang);applyLang()}));
applyLang();update();
</script></body></html>`;
}
