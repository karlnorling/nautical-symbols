import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{N as n,P as r,c as i,s as a}from"./blocks-C_NgoiXY.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...r(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`Nautical Symbols/Assets & API`}),`
`,c.jsx(t.h1,{id:`assets--programmatic-api`,children:`Assets & Programmatic API`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`@nautical-symbols/core`}),` package exposes typed data for all nautical symbols alongside helper functions for filtering and lookup. The `,c.jsx(t.code,{children:`@nautical-symbols/assets`}),` package provides pre-built image files at multiple resolutions.`]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`installation`,children:`Installation`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-sh`,children:`npm install @nautical-symbols/core @nautical-symbols/assets
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`programmatic-api`,children:`Programmatic API`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import {
  getAllSymbols,
  getSymbol,
  getSymbolsByCategory,
} from '@nautical-symbols/core';
`})}),`
`,c.jsx(t.h3,{id:`getallsymbols`,children:c.jsx(t.code,{children:`getAllSymbols()`})}),`
`,c.jsx(t.p,{children:`Returns all nautical symbols.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`const all = getAllSymbols();
// → NauticalSymbol[]
`})}),`
`,c.jsx(t.h3,{id:`getsymbolid`,children:c.jsx(t.code,{children:`getSymbol(id)`})}),`
`,c.jsx(t.p,{children:`Look up a single symbol by its slug ID.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`const alfa = getSymbol('flag-alfa');
// → NauticalSymbol | undefined

const canBuoy = getSymbol('chart-can-buoy-red');
`})}),`
`,c.jsx(t.h3,{id:`getsymbolsbycategorycategory`,children:c.jsx(t.code,{children:`getSymbolsByCategory(category)`})}),`
`,c.jsxs(t.p,{children:[`Filter symbols by category, or by group with `,c.jsx(t.code,{children:`getSymbolsByGroup`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`const letters   = getSymbolsByCategory('letter-flags');
const pennants  = getSymbolsByCategory('number-pennants');
const cardinals = getSymbolsByCategory('cardinal-marks');
const flags     = getSymbolsByGroup('flags');
const ensigns   = getSymbolsByGroup('ensigns');
const chart     = getSymbolsByGroup('chart');
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsxs(t.h2,{id:`nauticalsymbol-type`,children:[c.jsx(t.code,{children:`NauticalSymbol`}),` type`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`interface NauticalSymbol {
  id: string;          // e.g. 'flag-alfa'
  code: string;        // e.g. 'flag-alfa' (same as id)
  name: string;        // e.g. 'A (Alfa)'
  category: NauticalSymbolCategory;
  description: string; // accessible description
  svg: string;         // inline SVG markup
  assets: NauticalSymbolAssets;
}

interface NauticalSymbolAssets {
  svg: string;                    // relative path to original SVG
  png: Record<number, string>;    // size → relative path (240, 512, 768, 1024, 2048)
  jpg: Record<number, string>;    // same sizes
  webp: Record<number, string>;   // same sizes
}

type NauticalSymbolCategory = 'letter-flags' | 'number-pennants' | 'nato-number-flags' | 'special-pennants' | 'civil-ensigns' | 'naval-ensigns' | 'jacks' | 'cardinal-marks' | 'lateral-marks' | 'isolated-danger-marks' | 'special-marks' | 'beacons' | 'topmarks' | 'lights' | 'dangers' | 'areas' | 'harbour' | 'other';
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`categories`,children:`Categories`}),`
`,c.jsxs(t.table,{children:[c.jsx(t.thead,{children:c.jsxs(t.tr,{children:[c.jsx(t.th,{children:`Category`}),c.jsx(t.th,{children:`Symbols`}),c.jsx(t.th,{children:`Group`}),c.jsx(t.th,{children:`Contents`})]})}),c.jsxs(t.tbody,{children:[c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`letter-flags`})}),c.jsx(t.td,{children:`26`}),c.jsx(t.td,{children:`flags`}),c.jsx(t.td,{children:`ICS letter flags Alfa–Zulu, with single-flag meanings`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`number-pennants`})}),c.jsx(t.td,{children:`10`}),c.jsx(t.td,{children:`flags`}),c.jsx(t.td,{children:`ICS numeral pennants 0–9`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`nato-number-flags`})}),c.jsx(t.td,{children:`10`}),c.jsx(t.td,{children:`flags`}),c.jsx(t.td,{children:`NATO numeral flags 0–9`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`special-pennants`})}),c.jsx(t.td,{children:`5`}),c.jsx(t.td,{children:`flags`}),c.jsx(t.td,{children:`Answer (code) pennant and the four substitutes`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`civil-ensigns`})}),c.jsx(t.td,{children:`82`}),c.jsx(t.td,{children:`ensigns`}),c.jsx(t.td,{children:`Civil, government, reserve and yacht ensigns, per country`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`naval-ensigns`})}),c.jsx(t.td,{children:`104`}),c.jsx(t.td,{children:`ensigns`}),c.jsx(t.td,{children:`Naval, naval auxiliary and coast guard ensigns, per country`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`jacks`})}),c.jsx(t.td,{children:`86`}),c.jsx(t.td,{children:`ensigns`}),c.jsx(t.td,{children:`Naval and civil jacks, per country`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`cardinal-marks`})}),c.jsx(t.td,{children:`24`}),c.jsx(t.td,{children:`chart`}),c.jsx(t.td,{children:`North, east, south and west cardinal marks`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`lateral-marks`})}),c.jsx(t.td,{children:`124`}),c.jsx(t.td,{children:`chart`}),c.jsx(t.td,{children:`Red and green port / starboard buoys and beacons`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`isolated-danger-marks`})}),c.jsx(t.td,{children:`6`}),c.jsx(t.td,{children:`chart`}),c.jsx(t.td,{children:`Isolated danger marks`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`special-marks`})}),c.jsx(t.td,{children:`2`}),c.jsx(t.td,{children:`chart`}),c.jsx(t.td,{children:`Special marks (X-shaped topmark)`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`beacons`})}),c.jsx(t.td,{children:`3`}),c.jsx(t.td,{children:`chart`}),c.jsx(t.td,{children:`Unpainted beacons and stakes`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`topmarks`})}),c.jsx(t.td,{children:`16`}),c.jsx(t.td,{children:`chart`}),c.jsx(t.td,{children:`Buoyage topmarks`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`lights`})}),c.jsx(t.td,{children:`8`}),c.jsx(t.td,{children:`chart`}),c.jsx(t.td,{children:`Light symbols and flares`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`dangers`})}),c.jsx(t.td,{children:`14`}),c.jsx(t.td,{children:`chart`}),c.jsx(t.td,{children:`Rocks, wrecks and obstructions`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`areas`})}),c.jsx(t.td,{children:`13`}),c.jsx(t.td,{children:`chart`}),c.jsx(t.td,{children:`Anchorage, fishing and traffic areas`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`harbour`})}),c.jsx(t.td,{children:`10`}),c.jsx(t.td,{children:`chart`}),c.jsx(t.td,{children:`Harbours, marinas, pilot stations, lock gates and offices`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`other`})}),c.jsx(t.td,{children:`2`}),c.jsx(t.td,{children:`chart`}),c.jsx(t.td,{children:`Diving sites`})]})]})]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`asset-files`,children:`Asset files`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`@nautical-symbols/assets`}),` package ships pre-converted raster images at five resolutions in PNG, JPG, and WebP formats alongside the original SVGs.`]}),`
`,c.jsx(t.h3,{id:`directory-layout`,children:`Directory layout`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{children:`assets/
  letter-flags/
    flag-alfa/
      flag-alfa.svg
      flag-alfa_240x240.png
      flag-alfa_512x512.png
      flag-alfa_768x768.png
      flag-alfa_1024x1024.png
      flag-alfa_2048x2048.png
      flag-alfa_240x240.jpg
      flag-alfa_240x240.webp
      …
  special-pennants/
      …
  civil-ensigns/
      …
  naval-ensigns/
      …
  jacks/
    substitute-1/
      substitute-1.svg
      …
  cardinal-marks/
  lateral-marks/
  …
`})}),`
`,c.jsx(t.h3,{id:`resolve-asset-paths-via-the-api`,children:`Resolve asset paths via the API`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { getSymbol } from '@nautical-symbols/core';

const symbol = getSymbol('flag-alfa');
if (symbol) {
  console.log(symbol.assets.svg);       // 'letter-flags/flag-alfa/flag-alfa.svg'
  console.log(symbol.assets.png[512]);  // 'letter-flags/flag-alfa/flag-alfa_512x512.png'
  console.log(symbol.assets.webp[240]); // 'letter-flags/flag-alfa/flag-alfa_240x240.webp'
}
`})})]})}function s(e={}){let{wrapper:t}={...r(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),i()})))()}l();export{s as default};