# ARA 1041 · Guía de Energía Eólica

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="120" alt="logo de ARA 1041">

> Una colina ventosa, tres turbinas y una estimación honesta — decisiones prácticas sobre viento, enteramente en tu máquina.

ARA 1041 ayuda a juzgar si una pequeña turbina eólica tiene sentido en un
sitio: recorres una ruta de decisión — **sitio → turbina → dinero** — y
recibes una estimación educativa de generación anual, factor de capacidad,
retorno simple y una puntuación de 0–100 con salvedades explícitas. La
interfaz es trilingüe (inglés por defecto, portugués, español), con
selector visible y preferencia guardada. Todo funciona local y privado:
sin nube, sin telemetría, sin red externa, cero dependencias.

![print](assets/print.png)

## Qué hace

- Extrapola el viento medio desde la altura de referencia hasta la altura
  del buje (ley de potencia, rugosidad por terreno: abierto / suburbano /
  arbolado).
- Calcula el **factor de capacidad** bruto integrando una distribución de
  Rayleigh (Weibull k = 2) contra una curva de potencia simplificada
  (arranque a 3 m/s, nominal a 12 m/s, corte a 25 m/s).
- Estima la **generación neta anual** tras pérdidas y disponibilidad, la
  producción específica (kWh/kW) y la potencia media.
- Divide la generación entre autoconsumo y exportación, valora el
  beneficio anual, el **retorno simple** y el neto en la vida útil.
- Muestra el CO₂ evitado ilustrativo, la forma mes a mes, la sensibilidad a
  un error de ±10 %/±20 % en el viento, puntuación 0–100 y recomendación
  con salvedades.

![grafico](assets/grafico.svg)

## Demo (salida real, sitio ficticio)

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

## Cómo ejecutar

Requiere Node.js 22+ (type stripping nativo de TypeScript). Cero dependencias.

```bash
./bin/ara1041 demo                          # demo sin conexión
./bin/ara1041 avaliar exemplo/sitio.json    # evalúa un JSON de sitio
./bin/ara1041 avaliar exemplo/sitio.json --json
./bin/ara1041 grafico                       # gráfico determinista (SVG)
./bin/ara1041 serve                         # guía web
./bin/ara1041 --version
make test                                   # suite de pruebas
make check                                  # pruebas + diff del gráfico + demo + ejemplo
```

La guía web se abre en <http://127.0.0.1:10410/> — un panel oscuro de
colina ventosa en verde azulado, donde las turbinas giran más rápido al
subir el control de viento y todos los resultados se actualizan en vivo.
Usa el selector EN/PT/ES arriba; tu elección se guarda en `localStorage`.

Campos del JSON del sitio: `meanWindMs`, `hubHeightM`, `ratedKw`
(obligatorios) y opcionales `referenceHeightM`, `terrain`, `lossesPct`,
`availabilityPct`, `installCost`, `pricePerKwh`, `exportPriceFactor`,
`annualConsumptionKwh`, `lifetimeYears`, `gridKgCo2PerKwh`. Ver
`exemplo/sitio.json`.

## API (solo local, 127.0.0.1:10410)

| Ruta | Descripción |
|---|---|
| `GET /` | Guía web trilingüe (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1041","porta":10410}` |
| `GET /api/demo` | Entrada + resultado de la demo en JSON |
| `POST /api/evaluate` | JSON del sitio → estimación completa (alias: `/api/avaliar`) |

## Pruebas

```bash
node --test tests/*.test.ts   # o: make test
```

La suite cubre la curva de potencia, la extrapolación al buje, el factor
de capacidad, la aritmética del retorno, la validación, la API HTTP, la
página trilingüe (conjuntos de claves i18n iguales en EN/PT/ES, selector,
preferencia guardada) y que los tres README existen y se enlazan.

## Privacidad

Local y privado por diseño: el servidor escucha solo en `127.0.0.1`, sin
CDN, sin telemetría y sin peticiones externas. Tus datos de sitio y costo
nunca salen de tu computadora.

## Límites honestos

Esto es una **estimación educativa** de un modelo simplificado
(distribución de Rayleigh, curva de potencia genérica, estacionalidad y
factor de CO₂ de la red ilustrativos, retorno simple sin financiación,
mantenimiento ni ajuste de precios). **No** sustituye un estudio de
viento, anemometría en el sitio, ingeniería estructural o eléctrica,
permisos, aprobación de conexión a la red ni a un profesional cualificado.
Mide el viento antes de comprar cualquier turbina: errores pequeños en el
viento medio cambian mucho la generación, como muestra la tabla de
sensibilidad.

## Licencia

MIT © 2026 allyxzs. Parte de la familia ARA de agentes locales y privados.
