import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{N as n,P as r,c as i,i as a,n as o,s}from"./blocks-C_NgoiXY.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./SVGSprite.stories-D4Ab_qAy.js";function m(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...r(),...e.components};return g.jsxs(g.Fragment,{children:[g.jsx(s,{of:f}),`
`,g.jsx(t.h1,{id:`svg-sprite`,children:`SVG Sprite`}),`
`,g.jsxs(t.p,{children:[`A single `,g.jsx(t.code,{children:`sprite.svg`}),` contains all nautical symbols as `,g.jsx(t.code,{children:`<symbol>`}),` elements. Reference any symbol with `,g.jsx(t.code,{children:`<use href="#id">`}),` — one HTTP request serves every symbol.`]}),`
`,g.jsx(t.h2,{id:`installation`,children:`Installation`}),`
`,g.jsx(t.pre,{children:g.jsx(t.code,{className:`language-sh`,children:`npm install @nautical-symbols/sprite
`})}),`
`,g.jsx(t.h2,{id:`when-to-use`,children:`When to use`}),`
`,g.jsxs(t.table,{children:[g.jsx(t.thead,{children:g.jsxs(t.tr,{children:[g.jsx(t.th,{children:`Approach`}),g.jsx(t.th,{children:`Best for`})]})}),g.jsxs(t.tbody,{children:[g.jsxs(t.tr,{children:[g.jsx(t.td,{children:g.jsx(t.strong,{children:`SVG sprite`})}),g.jsx(t.td,{children:`Plain HTML, no framework, single network request`})]}),g.jsxs(t.tr,{children:[g.jsx(t.td,{children:`React components`}),g.jsx(t.td,{children:`React/JSX — richer props, TypeScript, tree-shakeable`})]}),g.jsxs(t.tr,{children:[g.jsx(t.td,{children:`CSS sprite`}),g.jsx(t.td,{children:`Class-name driven usage, CMS output, no JavaScript`})]})]})]}),`
`,g.jsx(t.hr,{}),`
`,g.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,g.jsx(t.h3,{id:`external-file-reference-recommended`,children:`External file reference (recommended)`}),`
`,g.jsx(t.pre,{children:g.jsx(t.code,{className:`language-html`,children:`<svg width="64" height="64" role="img" aria-label="A (Alfa)">
  <title>A (Alfa)</title>
  <use href="/assets/sprites/sprite.svg#flag-alfa" />
</svg>
`})}),`
`,g.jsx(t.h3,{id:`inline-sprite`,children:`Inline sprite`}),`
`,g.jsx(t.pre,{children:g.jsx(t.code,{className:`language-html`,children:`<div aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">
  <!-- paste contents of sprite.svg here -->
</div>

<svg width="64" height="64" role="img" aria-label="A (Alfa)">
  <title>A (Alfa)</title>
  <use href="#flag-alfa" />
</svg>
`})}),`
`,g.jsx(t.h3,{id:`react-with-bundler-import`,children:`React with bundler import`}),`
`,g.jsx(t.pre,{children:g.jsx(t.code,{className:`language-tsx`,children:`import spriteUrl from '@nautical-symbols/sprite/sprite.svg';

<svg width={64} height={64} role="img" aria-label="A (Alfa)">
  <title>A (Alfa)</title>
  <use href={\`\${spriteUrl}#flag-alfa\`} />
</svg>
`})}),`
`,g.jsx(t.hr,{}),`
`,g.jsx(t.h2,{id:`symbol-id-pattern`,children:`Symbol ID pattern`}),`
`,g.jsxs(t.p,{children:[`Symbol IDs are the symbol codes: `,g.jsx(t.code,{children:`flag-alfa`}),`, `,g.jsx(t.code,{children:`chart-can-buoy-red`}),`, `,g.jsx(t.code,{children:`pennant-1`}),`, etc. Enumerate all IDs from `,g.jsx(t.code,{children:`sprite-ids.json`}),`:`]}),`
`,g.jsx(t.pre,{children:g.jsx(t.code,{className:`language-ts`,children:`import ids from '@nautical-symbols/sprite/sprite-ids.json';
`})}),`
`,g.jsx(t.hr,{}),`
`,g.jsx(t.h2,{id:`signal-flags`,children:`Signal flags`}),`
`,g.jsx(t.p,{children:`International Code of Signals letter flags, number pennants, NATO number flags, the answer pennant and the substitutes.`}),`
`,g.jsx(o,{of:l}),`
`,g.jsx(t.h2,{id:`chart-symbols`,children:`Chart symbols`}),`
`,g.jsx(t.p,{children:`INT 1 paper-chart and ECDIS symbols: buoys, beacons, topmarks, lights, dangers and areas.`}),`
`,g.jsx(o,{of:u}),`
`,g.jsx(t.hr,{}),`
`,g.jsx(t.h2,{id:`all-symbols`,children:`All symbols`}),`
`,g.jsx(o,{of:p}),`
`,g.jsx(t.hr,{}),`
`,g.jsx(t.h2,{id:`single-icon-with-controls`,children:`Single icon with controls`}),`
`,g.jsx(o,{of:c}),`
`,g.jsx(a,{of:c})]})}function h(e={}){let{wrapper:t}={...r(),...e.components};return t?g.jsx(t,{...e,children:g.jsx(m,{...e})}):m(e)}var g;function _(){return(_=e((()=>{g=t(),n(),i(),d()})))()}_();export{h as default};