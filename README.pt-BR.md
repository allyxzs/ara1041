# ARA 1041 · Guia de Energia Eólica

[English](README.md) · **Português** · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="logo do ARA 1041">

> Uma colina ventosa, três turbinas e uma estimativa honesta — decisões práticas sobre vento, inteiramente na sua máquina.

O ARA 1041 ajuda a julgar se uma pequena turbina eólica faz sentido num
local: você percorre uma trilha de decisão — **local → turbina → dinheiro**
— e recebe uma estimativa educacional de geração anual, fator de
capacidade, retorno simples e uma pontuação de 0–100 com ressalvas
explícitas. A interface é trilíngue (inglês por padrão, português,
espanhol), com seletor visível e preferência salva. Tudo roda local e
privado: sem nuvem, sem telemetria, sem rede externa, zero dependências.

![print](assets/print.png)

## O que ele faz

- Extrapola o vento médio da altura de referência para a altura do cubo
  (lei de potência, rugosidade por terreno: aberto / suburbano / arborizado).
- Calcula o **fator de capacidade** bruto integrando uma distribuição de
  Rayleigh (Weibull k = 2) contra uma curva de potência simplificada
  (partida a 3 m/s, nominal a 12 m/s, corte a 25 m/s).
- Estima a **geração líquida anual** após perdas e disponibilidade, a
  produção específica (kWh/kW) e a potência média.
- Divide a geração entre autoconsumo e exportação, valora o benefício
  anual, o **retorno simples** e o líquido na vida útil.
- Mostra o CO₂ evitado ilustrativo, a forma mês a mês, a sensibilidade a
  erro de ±10 %/±20 % no vento, pontuação 0–100 e recomendação com ressalvas.

![grafico](assets/grafico.svg)

## Demo (saída real, local fictício)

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

## Como rodar

Requer Node.js 22+ (type stripping nativo de TypeScript). Zero dependências.

```bash
./bin/ara1041 demo                          # demo offline
./bin/ara1041 avaliar exemplo/sitio.json    # avalia um JSON de local
./bin/ara1041 avaliar exemplo/sitio.json --json
./bin/ara1041 grafico                       # gráfico determinístico (SVG)
./bin/ara1041 serve                         # guia web
./bin/ara1041 --version
make test                                   # suíte de testes
make check                                  # testes + diff do gráfico + demo + exemplo
```

O guia web abre em <http://127.0.0.1:10410/> — um dashboard escuro de
colina ventosa em verde-azulado, onde as turbinas giram mais rápido
conforme você sobe o slider de vento e todos os resultados atualizam ao
vivo. Use o seletor EN/PT/ES no topo; a escolha fica salva em
`localStorage`.

Campos do JSON do local: `meanWindMs`, `hubHeightM`, `ratedKw`
(obrigatórios) e opcionais `referenceHeightM`, `terrain`, `lossesPct`,
`availabilityPct`, `installCost`, `pricePerKwh`, `exportPriceFactor`,
`annualConsumptionKwh`, `lifetimeYears`, `gridKgCo2PerKwh`. Veja
`exemplo/sitio.json`.

## API (só local, 127.0.0.1:10410)

| Rota | Descrição |
|---|---|
| `GET /` | Guia web trilíngue (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1041","porta":10410}` |
| `GET /api/demo` | Entrada + resultado da demo em JSON |
| `POST /api/evaluate` | JSON do local → estimativa completa (alias: `/api/avaliar`) |

## Testes

```bash
node --test tests/*.test.ts   # ou: make test
```

A suíte cobre curva de potência, extrapolação para o cubo, fator de
capacidade, aritmética do retorno, validação, a API HTTP, a página
trilíngue (conjuntos de chaves i18n iguais em EN/PT/ES, seletor,
preferência salva) e que os três READMEs existem e se linkam.

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1`, sem CDN,
sem telemetria e sem requisição externa. Seus dados de local e custo nunca
saem do seu computador.

## Limites honestos

Isto é uma **estimativa educacional** de um modelo simplificado
(distribuição de Rayleigh, curva de potência genérica, sazonalidade e fator
de CO₂ da rede ilustrativos, retorno simples sem financiamento, manutenção
ou reajuste de preço). **Não** substitui estudo de vento, anemometria no
local, engenharia estrutural ou elétrica, licenças, aprovação de conexão à
rede nem um profissional qualificado. Meça o vento antes de comprar
qualquer turbina — erros pequenos no vento médio mudam muito a geração,
como mostra a tabela de sensibilidade.

## Licença

MIT © 2026 allyxzs. Parte da família ARA de agentes locais e privados.
