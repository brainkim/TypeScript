var b=(r=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(r,{get:(t,n)=>(typeof require<"u"?require:t)[n]}):r)(function(r){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+r+'" is not supported')});var d={Basics:`// A binding element can carry its own type.
// \`{ a :: T }\` is \`{ a : b : T }\` with the rename left out.

interface ConnectOptions {
    timeout?: number;
    secure?: boolean;
}

export function connect({
    host :: string,
    port :: number = 5432,
    user : username : string,
    password :?: string,
    ...options: ConnectOptions
}) {
    return { host, port, username, password, options };
}

connect({ host: "localhost", user: "me", timeout: 1000 });

// Errors are reported as with any other annotation.
connect({ host: 5432, user: "me" });
`,Arrays:`// Array elements have no rename slot, so the type follows the binding,
// as in a named tuple member.

export function span([start: number, end?: number, ...rest: string[]]) {
    return { start, end, rest };
}

span([0]);
span([0, 10, "a", "b"]);

// Patterns nest.
export function first([{ id :: number, label :?: string }, ...others: string[]]) {
    return label ?? String(id) + others.join();
}

// Arrow functions, methods and signatures work the same way.
const sum = ([a: number, b: number]) => a + b;

interface Point {
    move({ dx :: number, dy :: number }): void;
}
`,Mixed:`// Inline types can be combined with a type on the whole pattern.
// Each binding must be consistent with what it destructures.

interface Props {
    title: string;
    count: number;
    onClose?: () => void;
}

// \`title\` is widened by its inline type; \`count\` comes from Props.
export function Card({ title :: string | undefined, count, onClose }: Props) {
    return [title, count, onClose] as const;
}

// An inline type that contradicts the annotation is an error.
export function Broken({ count :: string }: Props) {}

// Variables take the rest of their types from the initializer.
const { title :: string, count } = { title: "Hello", count: 3 };
`,Inference:`// In a callback, unannotated bindings come from the context.

declare function on(
    event: "move",
    handler: (e: { x: number; y: number; target: Element }) => void,
): void;

on("move", ({ x :: number, y, target }) => {
    target.textContent = String(x + y);
});

// A pattern that types every binding acts as the parameter's annotation,
// so generic inference can read it.

declare function define<T>(render: (props: T) => void): (props: T) => void;

export const Greeting = define(({ name :: string, excited :?: boolean }) => {});

Greeting({ name: "world" });
Greeting({ name: 42 });
`,"Where it's not allowed":`// Inline types are only for declarations. These are errors:

declare const items: { a: string }[];

// catch clauses
try {} catch ({ message :: string }) {}

// for...of heads
for (const { a :: string } of items) {}

// optional rest elements
function f([...rest?: string[]]) {}

// Destructuring assignments and \`[x :: T]\` are syntax errors.
// Uncomment one to see it (syntax errors hide the errors above).
// let a: string; ({ a :: string } = { a: "" });
// function g([x :: number]) {}
`};var P="https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs",s=r=>document.querySelector(r),l=s("#status"),C=s("#strict"),x=s("#target"),c=s("#example"),p=s("#share"),O=s("#error-count"),L=s("#errors"),E=new Worker(new URL("./worker.js",import.meta.url),{type:"module"}),B=0,v=new Map,M=!1;function T(r){let t=B++;return E.postMessage({...r,id:t}),new Promise((n,a)=>v.set(t,{resolve:n,reject:a}))}E.addEventListener("message",r=>{let t=r.data;if(t.kind==="progress"){let n=a=>(a/1e6).toFixed(1);l.textContent=t.compiling?"Starting the compiler\u2026":`Downloading the compiler\u2026 ${n(t.loaded)}${t.total?` of ${n(t.total)}`:""} MB`}else if(t.kind==="ready")M=!0,l.textContent="Ready";else if(t.kind==="fatal")l.textContent=`The compiler failed to load: ${t.message}`,l.classList.add("bad");else if(t.kind==="result"){let n=v.get(t.id);v.delete(t.id),t.error?n?.reject(new Error(t.error)):n?.resolve(t.result)}});async function H(r){let t=new Blob([r]).stream().pipeThrough(new CompressionStream("deflate-raw")),n=new Uint8Array(await new Response(t).arrayBuffer()),a="";for(let m of n)a+=String.fromCharCode(m);return btoa(a).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}async function N(r){let t=atob(r.replace(/-/g,"+").replace(/_/g,"/")),n=Uint8Array.from(t,m=>m.charCodeAt(0)),a=new Blob([n]).stream().pipeThrough(new DecompressionStream("deflate-raw"));return await new Response(a).text()}async function j(){let r=location.hash.match(/^#code\/(.+)$/);if(r)try{return c.value="",await N(r[1])}catch{}return c.value="Basics",d.Basics}for(let r of Object.keys(d))c.add(new Option(r,r));function k(){return matchMedia("(prefers-color-scheme: dark)").matches?"vs-dark":"vs"}b.config({paths:{vs:P}});b(["vs/editor/editor.main"],async()=>{let r=await monaco.languages.getLanguages().find(o=>o.id==="typescript").loader();monaco.languages.register({id:"ts-inline"}),monaco.languages.setMonarchTokensProvider("ts-inline",r.language),monaco.languages.setLanguageConfiguration("ts-inline",r.conf);let t={language:"ts-inline",theme:k(),automaticLayout:!0,minimap:{enabled:!1},fontSize:14,scrollBeyondLastLine:!1,tabSize:4,fixedOverflowWidgets:!0},n=monaco.editor.create(s("#input"),{...t,value:await j()}),a=monaco.editor.create(s("#js"),{...t,value:"",readOnly:!0,language:"javascript"}),m=monaco.editor.create(s("#dts"),{...t,value:"",readOnly:!0});matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>monaco.editor.setTheme(k()));let S=o=>o.category==="error"?monaco.MarkerSeverity.Error:o.category==="warning"?monaco.MarkerSeverity.Warning:monaco.MarkerSeverity.Info;function $(o){if(monaco.editor.setModelMarkers(n.getModel(),"tsc",o.map(e=>({severity:S(e),message:e.message,code:`TS${e.code}`,startLineNumber:e.startLine+1,startColumn:e.startColumn+1,endLineNumber:e.endLine+1,endColumn:Math.max(e.endColumn+1,e.startLine===e.endLine?e.startColumn+2:1)}))),O.textContent=String(o.length),L.replaceChildren(...o.map(e=>{let i=document.createElement("li");i.className=e.category;let u=document.createElement("button");u.className="where",u.textContent=`${e.startLine+1}:${e.startColumn+1}`,u.addEventListener("click",()=>{n.setPosition({lineNumber:e.startLine+1,column:e.startColumn+1}),n.revealLineInCenter(e.startLine+1),n.focus()});let h=document.createElement("span");h.className="code",h.textContent=`TS${e.code}`;let y=document.createElement("span");return y.className="message",y.textContent=e.message,i.append(u,h,y),i})),o.length===0){let e=document.createElement("li");e.className="none",e.textContent="No errors",L.append(e)}}let f=0;async function g(){let o=++f;try{let e=await T({kind:"compile",code:n.getValue(),options:{strict:C.checked,target:x.value}});if(o!==f)return;$(e.diagnostics),a.setValue(e.js),m.setValue(e.dts),l.textContent=`Checked in ${e.milliseconds} ms`,l.classList.remove("bad")}catch(e){if(o!==f)return;l.textContent=`Compiler error: ${e.message}`,l.classList.add("bad")}}let w;function A(){clearTimeout(w),w=setTimeout(g,250)}n.onDidChangeModelContent(()=>{c.value&&n.getValue()!==d[c.value]&&(c.value=""),A()}),C.addEventListener("change",g),x.addEventListener("change",g),c.addEventListener("change",()=>{c.value&&(n.setValue(d[c.value]),history.replaceState(null,"",location.pathname))}),p.addEventListener("click",async()=>{let o=`${location.origin}${location.pathname}#code/${await H(n.getValue())}`;history.replaceState(null,"",o);try{await navigator.clipboard.writeText(o),p.textContent="Link copied"}catch{p.textContent="Link in address bar"}setTimeout(()=>p.textContent="Share",2e3)}),monaco.languages.registerHoverProvider("ts-inline",{async provideHover(o,e){if(!M||o!==n.getModel())return;let i=o.getWordAtPosition(e);if(i)try{let u=await T({kind:"hover",position:o.getOffsetAt(e)});return u?{range:new monaco.Range(e.lineNumber,i.startColumn,e.lineNumber,i.endColumn),contents:[{value:"```ts\n"+u+"\n```"}]}:void 0}catch{return}}});for(let o of document.querySelectorAll("[role=tab]"))o.addEventListener("click",()=>{for(let e of document.querySelectorAll("[role=tab]")){let i=e===o;e.setAttribute("aria-selected",String(i)),s(`#${e.getAttribute("aria-controls")}`).hidden=!i}a.layout(),m.layout()});g()});
