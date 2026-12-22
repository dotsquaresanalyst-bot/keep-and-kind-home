/* Small template renderer: draws <template id="home"> with React.
   {{name}} reads a value from renderVals(), <sc-for list as> repeats, <sc-if value> shows or hides. */
(() => {
const get=(p,s)=>{p=p.trim();if(p==='true')return true;if(p==='false')return false;return p.split('.').reduce((o,k)=>{if(o==null||!(k in o)){console.warn('Missing template value: '+p);return undefined}return o[k]},s)};
const val=(v,s)=>{const m=v.match(/^\{\{([^}]+)\}\}$/);return m?get(m[1],s):v.replace(/\{\{([^}]+)\}\}/g,(_,p)=>get(p,s)??'')};
const M={class:'className',for:'htmlFor',onclick:'onClick',onchange:'onChange',onsubmit:'onSubmit',onkeydown:'onKeyDown',onmouseenter:'onMouseEnter',tabindex:'tabIndex',novalidate:'noValidate',autocomplete:'autoComplete','stroke-width':'strokeWidth'};
const sty=t=>{const o={};t.split(';').forEach(r=>{const i=r.indexOf(':');if(i<0)return;let k=r.slice(0,i).trim(),v=r.slice(i+1).trim();o[k.startsWith('--')?k:k.replace(/-(\w)/g,(_,c)=>c.toUpperCase())]=v});return o};
const R=(n,s,k)=>{if(n.nodeType===3){const t=n.nodeValue;return /\{\{/.test(t)?t.split(/(\{\{[^}]+\}\})/).map(q=>val(q,s)):t}if(n.nodeType!==1)return null;const T=n.localName;
if(T==='sc-for'){return (val(n.getAttribute('list'),s)||[]).map((it,i)=>React.createElement(React.Fragment,{key:i},kids(n,{...s,[n.getAttribute('as')]:it,$index:i})))}
if(T==='sc-if')return val(n.getAttribute('value'),s)?React.createElement(React.Fragment,{key:k},kids(n,s)):null;
const p={key:k};for(const a of n.attributes){const v=val(a.value,s);p[M[a.name]||a.name]=a.name==='style'?sty(v):v}
const c=kids(n,s);return React.createElement(T,p,...(c.length?c:[]))};
const kids=(n,s)=>[...n.childNodes].map((c,i)=>R(c,s,i));

class TemplateComponent extends React.Component {
  render() {
    const values = this.renderVals();
    return [...document.getElementById('home').content.childNodes].map((n, i) => R(n, values, i));
  }
}
window.TemplateComponent = TemplateComponent;
window.mountTemplate = (Page) => ReactDOM.createRoot(document.getElementById('app')).render(React.createElement(Page));
})();
