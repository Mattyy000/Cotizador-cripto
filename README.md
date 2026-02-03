<h1 align="center">🪙 Cotizador de Criptomonedas</h1>

###

<div align="center">
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" height="60" alt="html5 logo"  />
  <img width="12" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" height="60" alt="css logo"  />
  <img width="12" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" height="60" alt="javascript logo"  />
  <img width="12" />
  <img src="https://skillicons.dev/icons?i=ts" height="60" alt="typescript logo"  />
  <img width="12" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" height="60" alt="react logo"  />
</div>

###

Aplicación para cotizar el precio actual de criptomonedas frente a una moneda fiat. Permite seleccionar la criptomoneda (top por capitalización) y la moneda (USD, MXN, ARS, EUR, GBP), mostrando precio, máximos/mínimos del día, variación 24h, última actualización e imagen.

## Características

- Selección de criptomoneda y moneda con validación simple.
- Cotización detallada: `PRICE`, `HIGHDAY`, `LOWDAY`, `CHANGE24HOUR`, `LASTUPDATE`, `IMAGEURL`.
- Carga con `Spinner` y manejo básico de estado de carga.
- Tipado fuerte y validación de respuestas de API con `TypeScript` + `Zod`.
- Estado global sencillo con `Zustand`.

## Tecnologías

- React 18 + Vite
- TypeScript
- Zustand (estado)
- Axios (HTTP)
- Zod (validación de esquemas)
- CryptoCompare API

## Requisitos

- Node.js 18+
- npm

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

- Arranca el servidor de desarrollo con HMR.
- Abre `http://localhost:5173/` (o el puerto que indique Vite).

## Build

```bash
npm run build
```

- Genera la carpeta `dist/` lista para producción.

## Preview local del build

```bash
npm run preview
```

- Sirve el contenido de `dist/` para verificar antes de desplegar.

## Estructura del proyecto

- `src/components/CriptoSearchForm.tsx`: Formulario de selección de moneda y cripto.
- `src/components/CryptoPriceDisplay.tsx`: Muestra la cotización con imagen y métricas.
- `src/components/Spinner.tsx`: Indicador de cargando.
- `src/services/CryptoServices.ts`: Llamadas HTTP a las APIs de CryptoCompare.
- `src/schema/crypto-schema.ts`: Esquemas Zod para validar respuestas de API y tipos base.
- `src/types/index.ts`: Tipos inferidos desde Zod (`Currency`, `CryptoCurrency`, `Pair`, `CryptoPrice`).
- `src/store.ts`: Estado global con `Zustand` (`cryptocurrencies`, `result`, `loading` y acciones).

## APIs utilizadas

- Top por capitalización (para poblar el listado de criptos):

  - `GET https://min-api.cryptocompare.com/data/top/mktcap?limit=10&tsym=USD`
  - Uso: se mapea `Data[].CoinInfo.FullName` (nombre) y `Data[].CoinInfo.Name` (símbolo).

- Cotización actual (detalle de precio):
  - `GET https://min-api.cryptocompare.com/data/pricemultifull?fsyms={CRIPTO}&tsyms={FIAT}`
  - Uso: se extrae `DISPLAY[CRIPTO][FIAT]` con claves `IMAGEURL`, `PRICE`, `HIGHDAY`, `LOWDAY`, `CHANGE24HOUR`, `LASTUPDATE`.

> Nota: Actualmente no se requiere API Key, pero CryptoCompare puede aplicar límites de rate. Considera añadir manejo de errores y reintentos si planeas producción.
