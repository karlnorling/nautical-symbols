import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{O as n}from"./iframe-v9kPnxGF.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{a as i,d as a,i as o,r as s,t as c}from"./src-D8tDa08P.js";var l,u;function d(){return(d=e((()=>{i(),l=Object.fromEntries(a.map(e=>[e.id,function(e){return`nautical-`+(e.replace(/\\/g,`/`).split(`/`).pop()??``).replace(/\.svg$/i,``).toLowerCase().replace(/[^a-z0-9]+/g,`-`)}(e.assets.svg)])),u=e=>l[e]})))()}var f=t({AllSymbols:()=>j,CardinalMarks:()=>D,ChartSymbols:()=>y,CivilEnsigns:()=>w,Dangers:()=>A,Ensigns:()=>v,Jacks:()=>E,LateralMarks:()=>O,LetterFlags:()=>b,NatoNumberFlags:()=>S,NavalEnsigns:()=>T,NumberPennants:()=>x,SignalFlags:()=>_,SpecialPennants:()=>C,Topmarks:()=>k,__namedExportsOrder:()=>M,default:()=>g}),p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{n(),i(),d(),p=r(),m=({size:e})=>{let t=c().map(e=>{let t=u(e.id);return t?`.${t} { background-image: url('/nautical-symbols/storybook/assets/${e.assets.svg}'); background-size: contain; background-repeat: no-repeat; background-position: center; }`:``}).filter(Boolean).join(`
`),n=`.nautical-icon { display: inline-block; width: ${e}px; height: ${e}px; }`;return p.jsx(`style`,{children:`${t}
${n}`})},h=({size:e=96,category:t})=>{let n=t===`flags`||t===`ensigns`||t===`chart`?o(t):t?s(t):c();return n.length===0?p.jsxs(`p`,{style:{color:`#888`,fontFamily:`sans-serif`},children:[`No symbols loaded. Run `,p.jsx(`code`,{children:`yarn update`}),` to populate symbol data.`]}):p.jsxs(p.Fragment,{children:[p.jsx(m,{size:e}),p.jsx(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(120px, 1fr))`,gap:`1.5rem`,padding:`1rem`},children:n.map(e=>{let t=u(e.id)??``;return p.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`0.4rem`},children:[p.jsx(`span`,{className:`nautical-icon ${t}`,role:`img`,"aria-label":e.name,title:e.name}),p.jsx(`span`,{style:{fontSize:`0.7rem`,textAlign:`center`,color:`#555`},children:e.code}),p.jsx(`span`,{style:{fontSize:`0.65rem`,textAlign:`center`,color:`#888`},children:e.name})]},e.id)})})]})},g={title:`Nautical Symbols/CSS Sprite`,component:h,parameters:{layout:`padded`},argTypes:{size:{control:{type:`number`,min:32,max:256,step:8}}}},_={name:`Signal flags`,render:({size:e})=>p.jsx(h,{size:e,category:`flags`}),args:{size:96}},v={name:`Ensigns and jacks`,render:({size:e})=>p.jsx(h,{size:e,category:`ensigns`}),args:{size:96}},y={name:`Chart symbols`,render:({size:e})=>p.jsx(h,{size:e,category:`chart`}),args:{size:96}},b={name:`Letter flags`,render:({size:e})=>p.jsx(h,{size:e,category:`letter-flags`}),args:{size:96}},x={name:`ICS number pennants`,render:({size:e})=>p.jsx(h,{size:e,category:`number-pennants`}),args:{size:96}},S={name:`NATO number flags`,render:({size:e})=>p.jsx(h,{size:e,category:`nato-number-flags`}),args:{size:96}},C={name:`Answer pennant and substitutes`,render:({size:e})=>p.jsx(h,{size:e,category:`special-pennants`}),args:{size:96}},w={name:`Civil ensigns`,render:({size:e})=>p.jsx(h,{size:e,category:`civil-ensigns`}),args:{size:96}},T={name:`Naval and coast guard ensigns`,render:({size:e})=>p.jsx(h,{size:e,category:`naval-ensigns`}),args:{size:96}},E={name:`Jacks`,render:({size:e})=>p.jsx(h,{size:e,category:`jacks`}),args:{size:96}},D={name:`Cardinal marks`,render:({size:e})=>p.jsx(h,{size:e,category:`cardinal-marks`}),args:{size:96}},O={name:`Lateral marks`,render:({size:e})=>p.jsx(h,{size:e,category:`lateral-marks`}),args:{size:96}},k={name:`Topmarks`,render:({size:e})=>p.jsx(h,{size:e,category:`topmarks`}),args:{size:96}},A={name:`Rocks, wrecks and obstructions`,render:({size:e})=>p.jsx(h,{size:e,category:`dangers`}),args:{size:96}},j={name:`All Symbols`,render:({size:e})=>p.jsx(h,{size:e}),args:{size:96}},M=[`SignalFlags`,`Ensigns`,`ChartSymbols`,`LetterFlags`,`NumberPennants`,`NatoNumberFlags`,`SpecialPennants`,`CivilEnsigns`,`NavalEnsigns`,`Jacks`,`CardinalMarks`,`LateralMarks`,`Topmarks`,`Dangers`,`AllSymbols`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Signal flags',
  render: ({
    size
  }) => <CSSGrid size={size} category="flags" />,
  args: {
    size: 96
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Ensigns and jacks',
  render: ({
    size
  }) => <CSSGrid size={size} category="ensigns" />,
  args: {
    size: 96
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Chart symbols',
  render: ({
    size
  }) => <CSSGrid size={size} category="chart" />,
  args: {
    size: 96
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Letter flags',
  render: ({
    size
  }) => <CSSGrid size={size} category="letter-flags" />,
  args: {
    size: 96
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'ICS number pennants',
  render: ({
    size
  }) => <CSSGrid size={size} category="number-pennants" />,
  args: {
    size: 96
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'NATO number flags',
  render: ({
    size
  }) => <CSSGrid size={size} category="nato-number-flags" />,
  args: {
    size: 96
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Answer pennant and substitutes',
  render: ({
    size
  }) => <CSSGrid size={size} category="special-pennants" />,
  args: {
    size: 96
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Civil ensigns',
  render: ({
    size
  }) => <CSSGrid size={size} category="civil-ensigns" />,
  args: {
    size: 96
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Naval and coast guard ensigns',
  render: ({
    size
  }) => <CSSGrid size={size} category="naval-ensigns" />,
  args: {
    size: 96
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Jacks',
  render: ({
    size
  }) => <CSSGrid size={size} category="jacks" />,
  args: {
    size: 96
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Cardinal marks',
  render: ({
    size
  }) => <CSSGrid size={size} category="cardinal-marks" />,
  args: {
    size: 96
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Lateral marks',
  render: ({
    size
  }) => <CSSGrid size={size} category="lateral-marks" />,
  args: {
    size: 96
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Topmarks',
  render: ({
    size
  }) => <CSSGrid size={size} category="topmarks" />,
  args: {
    size: 96
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Rocks, wrecks and obstructions',
  render: ({
    size
  }) => <CSSGrid size={size} category="dangers" />,
  args: {
    size: 96
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'All Symbols',
  render: ({
    size
  }) => <CSSGrid size={size} />,
  args: {
    size: 96
  }
}`,...j.parameters?.docs?.source}}}})))()}export{N as a,_ as i,f as n,y as r,j as t};