import{_ as p}from"./slidev/CodeBlockWrapper.vue_vue_type_script_setup_true_lang-BytItMTM.js";import{b as c,o as i,w as e,g as s,e as F,m,C as n,v as y,x as C,B as a}from"./modules/vue-qZzc76qp.js";import{_ as A}from"./text-window-DQBV33AT.js";import{u,f as d}from"./slidev/context-BnZ3YrJd.js";import"./modules/unplugin-icons-D1iqxTe1.js";import"./index-C5m5jxRj.js";import"./modules/shiki-C4fkm4ox.js";const R={__name:"slides.md__slidev_29",setup(_){const{$clicksContext:o,$frontmatter:r}=u();return o.setup(),(f,l)=>{const t=p;return i(),c(A,y(C(a(d)(a(r),28))),{window:e(g=>[F(t,m({},{ranges:[]}),{default:e(()=>[...l[0]||(l[0]=[s("pre",{class:"shiki theme-penguin slidev-code",style:{"background-color":"#282A36",color:"#F8F8F2"}},[s("code",{class:"language-bash"},[s("span",{class:"line"},[s("span",{style:{color:"#6272A4"}},"# Install the Memorix CLI")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#50FA7B"}},"brew"),s("span",{style:{color:"#F1FA8C"}}," install"),s("span",{style:{color:"#F1FA8C"}}," memorix")]),n(`
`),s("span",{class:"line"}),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#6272A4"}},"# Create a schema file")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#50FA7B"}},"cat"),s("span",{style:{color:"#FF79C6"}}," >"),s("span",{style:{color:"#F1FA8C"}}," schema.memorix"),s("span",{style:{color:"#FF79C6"}}," <<"),s("span",{style:{color:"#F8F8F2"}}," 'EOF'")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#F1FA8C"}},"Config {")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#F1FA8C"}},"  engine: Redis(env(REDIS_URL))")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#F1FA8C"}},"  export: {")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#F1FA8C"}},"    files: [")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#F1FA8C"}},"      {")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#F1FA8C"}},"        language: rust")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#F1FA8C"}},'        path: "memorix_generated.rs"')]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#F1FA8C"}},"      }")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#F1FA8C"}},"    ]")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#F1FA8C"}},"  }")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#F1FA8C"}},"}")]),n(`
`),s("span",{class:"line"}),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#F1FA8C"}},"Cache {")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#F1FA8C"}},"  counter: {")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#F1FA8C"}},"    payload: {")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#F1FA8C"}},"      value: u32")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#F1FA8C"}},"    }")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#F1FA8C"}},"  }")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#F1FA8C"}},"}")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#F8F8F2"}},"EOF")]),n(`
`),s("span",{class:"line"}),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#6272A4"}},"# Generate code")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#50FA7B"}},"memorix"),s("span",{style:{color:"#F1FA8C"}}," codegen"),s("span",{style:{color:"#F1FA8C"}}," schema.memorix")]),n(`
`),s("span",{class:"line"}),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#6272A4"}},"# Use in your Rust project")]),n(`
`),s("span",{class:"line"},[s("span",{style:{color:"#6272A4"}},"# use memorix_generated::*;")])])],-1)])]),_:1},16)]),default:e(()=>[l[1]||(l[1]=s("h1",null,"Getting Started with Memorix",-1)),l[2]||(l[2]=s("p",null,"Try it in under 5 minutes!",-1))]),_:1},16)}}};export{R as default};
