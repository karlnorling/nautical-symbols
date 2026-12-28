import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{N as n,P as r,c as i,n as a,s as o}from"./blocks-C_NgoiXY.js";import{a as s,i as c,n as l,r as u,t as d}from"./CSSSprite.stories-BNMJIDyR.js";function f(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,p:`p`,pre:`pre`,...r(),...e.components};return m.jsxs(m.Fragment,{children:[m.jsx(o,{of:l}),`
`,m.jsx(t.h1,{id:`css-sprite`,children:`CSS Sprite`}),`
`,m.jsxs(t.p,{children:[`Import `,m.jsx(t.code,{children:`sprite.css`}),` to get a set of `,m.jsx(t.code,{children:`.nautical-*`}),` utility classes. Apply a class to any block element sized with `,m.jsx(t.code,{children:`width`}),`/`,m.jsx(t.code,{children:`height`}),` — no JavaScript required.`]}),`
`,m.jsx(t.h2,{id:`installation`,children:`Installation`}),`
`,m.jsx(t.pre,{children:m.jsx(t.code,{className:`language-sh`,children:`npm install @nautical-symbols/css
`})}),`
`,m.jsx(t.h2,{id:`setup`,children:`Setup`}),`
`,m.jsx(t.pre,{children:m.jsx(t.code,{className:`language-js`,children:`import '@nautical-symbols/css/sprite.css';
`})}),`
`,m.jsx(t.pre,{children:m.jsx(t.code,{className:`language-css`,children:`@import '@nautical-symbols/css/sprite.css';
`})}),`
`,m.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,m.jsx(t.pre,{children:m.jsx(t.code,{className:`language-html`,children:`<span
  class="nautical-flag-alfa"
  style="display:inline-block; width:64px; height:64px"
  role="img"
  aria-label="A (Alfa)"
></span>
`})}),`
`,m.jsx(t.h3,{id:`css-helper`,children:`CSS helper`}),`
`,m.jsx(t.pre,{children:m.jsx(t.code,{className:`language-ts`,children:`import { getCssClassName } from '@nautical-symbols/css';

const cls = getCssClassName('flag-alfa'); // → 'nautical-flag-alfa'
element.className = cls;
`})}),`
`,m.jsx(t.hr,{}),`
`,m.jsx(t.h2,{id:`class-name-pattern`,children:`Class name pattern`}),`
`,m.jsxs(t.p,{children:[`Classes follow the pattern `,m.jsx(t.code,{children:`nautical-{code}`}),` — e.g. `,m.jsx(t.code,{children:`nautical-flag-alfa`}),`, `,m.jsx(t.code,{children:`nautical-iron`}),`, `,m.jsx(t.code,{children:`nautical-substitute-1`}),`.`]}),`
`,m.jsx(t.hr,{}),`
`,m.jsx(t.h2,{id:`signal-flags`,children:`Signal flags`}),`
`,m.jsx(t.p,{children:`International Code of Signals letter flags, number pennants, NATO number flags, the answer pennant and the substitutes.`}),`
`,m.jsx(a,{of:c}),`
`,m.jsx(t.h2,{id:`chart-symbols`,children:`Chart symbols`}),`
`,m.jsx(t.p,{children:`INT 1 paper-chart and ECDIS symbols: buoys, beacons, topmarks, lights, dangers and areas.`}),`
`,m.jsx(a,{of:u}),`
`,m.jsx(t.hr,{}),`
`,m.jsx(t.h2,{id:`all-symbols`,children:`All symbols`}),`
`,m.jsx(a,{of:d})]})}function p(e={}){let{wrapper:t}={...r(),...e.components};return t?m.jsx(t,{...e,children:m.jsx(f,{...e})}):f(e)}var m;function h(){return(h=e((()=>{m=t(),n(),i(),s()})))()}h();export{p as default};