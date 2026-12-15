var b=(r=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(r,{get:(t,n)=>(typeof require<"u"?require:t)[n]}):r)(function(r){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+r+'" is not supported')});var m={"Today vs. inline":`// The same function written with today's syntax and with inline types.

interface Options {
    retries?: number;
    signal?: AbortSignal;
}

// Today: every name appears twice, once in the pattern and once in the type.
export function fetchToday({
    url,
    method = "GET",
    headers: { accept = "application/json", ...otherHeaders },
    ...options
}: {
    url: string;
    method?: "GET" | "POST";
    headers: { accept?: string; [name: string]: string | undefined };
} & Options) {
    return { url, method, accept, otherHeaders, options };
}

// Inline: each name appears once, next to its type.
export function fetchInline({
    url :: string,
    method :: "GET" | "POST" = "GET",
    headers : {
        accept :: string = "application/json",
        ...otherHeaders: { [name: string]: string | undefined }
    },
    ...options: Options
}) {
    return { url, method, accept, otherHeaders, options };
}

// The .d.ts tab shows both. They match, except that a typed rest
// element becomes an intersection, so \`headers\` is \`{ accept?: string } & { ... }\`.
`,Basics:`// A binding element can carry its own type.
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
`,React:`import { useState, type ComponentProps, type ReactNode } from "react";

// Props are typed where they are destructured,
// with no separate Props interface to keep in sync.

export function Button({
    label :: string,
    onClick :: () => void,
    disabled :?: boolean,
}) {
    return <button onClick={onClick} disabled={disabled}>{label}</button>;
}

export function Counter({
    initial :: number = 0,
    step :: number = 1,
    children :?: ReactNode,
}) {
    const [count, setCount] = useState(initial);
    return (
        <div>
            {children}
            <Button label={\`Count: \${count}\`} onClick={() => setCount(count + step)} />
        </div>
    );
}

// Pass everything else through to the DOM element.
export function Link({
    href :: string,
    external :?: boolean,
    ...rest: Omit<ComponentProps<"a">, "href" | "target">
}) {
    return <a href={href} target={external ? "_blank" : undefined} {...rest} />;
}

export function App() {
    return (
        <>
            <Counter step={2}>Clicks</Counter>
            <Link href="/docs" external className="nav" />
            {/* Props are checked like any other annotation. */}
            <Button label="Reset" onClick={() => {}} disabled="yes" />
        </>
    );
}
`,"Renames and keys":`// \`{ key : name : Type }\` renames and types in one place.

export function rename({ id : userId : number, "first name" : first : string }) {
    return [userId, first];
}

// Optional and defaulted renames.
export function optional({ timeout : ms ?: number, retries : count : number = 3 }) {
    return [ms, count];
}

// Numeric and computed keys work as they do in a rename today.
const key = "kind";
export function keys({ 0 : head : string, [key] : kind : "a" | "b" }) {
    return [head, kind];
}

// Spacing and comments between the colons are allowed;
// \`{ a :: T }\` is just \`{ a : b : T }\` with \`b\` left out.
export function spaced({ a : : string, b : /* same name */ : number }) {
    return [a, b];
}
`,Nested:`// Patterns nest, and a nested pattern can have a type of its own.

// Objects inside objects. The intermediate property gets no name,
// only its contents are bound.
export function render({
    user : {
        name :: string,
        address : { city :: string, zip :?: string },
    },
    theme :: "light" | "dark" = "light",
}) {
    return \`\${name} in \${city} (\${zip ?? "?"}), \${theme}\`;
}

render({ user: { name: "Ada", address: { city: "London" } } });

// Arrays inside objects, and objects inside arrays.
export function plot({
    origin : [x: number, y: number],
    points : [
        { label :: string, value :: number },
        ...rest: { label: string; value: number }[]
    ],
}) {
    return [x, y, label, value, rest.length];
}

// A nested pattern with a default for the whole object.
export function config({
    db : { host :: string = "localhost", port :: number = 5432 } = {},
}) {
    return \`\${host}:\${port}\`;
}

config({});

// A nested pattern can also be typed as a whole, \`{ key : { ... } : Type }\`,
// and its bindings are then checked against that type.
interface Address { city: string; zip?: string }
export function ship({ to : { city :: string, zip } : Address }) {
    return [city, zip];
}

// Deep nesting gets dense quickly.
export function deep({ a : { b : { c : [d: number, { e :: string }] } } }) {
    return [d, e];
}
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
`};var P="https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs",s=r=>document.querySelector(r),l=s("#status"),x=s("#strict"),C=s("#target"),c=s("#example"),g=s("#share"),$=s("#error-count"),k=s("#errors"),E=new Worker(new URL("./worker.js",import.meta.url),{type:"module"}),j=0,v=new Map,S=!1;function T(r){let t=j++;return E.postMessage({...r,id:t}),new Promise((n,a)=>v.set(t,{resolve:n,reject:a}))}E.addEventListener("message",r=>{let t=r.data;if(t.kind==="progress"){let n=a=>(a/1e6).toFixed(1);l.textContent=t.compiling?"Starting the compiler\u2026":`Downloading the compiler\u2026 ${n(t.loaded)}${t.total?` of ${n(t.total)}`:""} MB`}else if(t.kind==="ready")S=!0,l.textContent="Ready";else if(t.kind==="fatal")l.textContent=`The compiler failed to load: ${t.message}`,l.classList.add("bad");else if(t.kind==="result"){let n=v.get(t.id);v.delete(t.id),t.error?n?.reject(new Error(t.error)):n?.resolve(t.result)}});async function H(r){let t=new Blob([r]).stream().pipeThrough(new CompressionStream("deflate-raw")),n=new Uint8Array(await new Response(t).arrayBuffer()),a="";for(let d of n)a+=String.fromCharCode(d);return btoa(a).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}async function N(r){let t=atob(r.replace(/-/g,"+").replace(/_/g,"/")),n=Uint8Array.from(t,d=>d.charCodeAt(0)),a=new Blob([n]).stream().pipeThrough(new DecompressionStream("deflate-raw"));return await new Response(a).text()}async function B(){let r=location.hash.match(/^#code\/(.+)$/);if(r)try{return c.value="",await N(r[1])}catch{}let t=Object.keys(m)[0];return c.value=t,m[t]}for(let r of Object.keys(m))c.add(new Option(r,r));function L(){return matchMedia("(prefers-color-scheme: dark)").matches?"vs-dark":"vs"}b.config({paths:{vs:P}});b(["vs/editor/editor.main"],async()=>{let r=await monaco.languages.getLanguages().find(o=>o.id==="typescript").loader();monaco.languages.register({id:"ts-inline"}),monaco.languages.setMonarchTokensProvider("ts-inline",r.language),monaco.languages.setLanguageConfiguration("ts-inline",r.conf);let t={language:"ts-inline",theme:L(),automaticLayout:!0,minimap:{enabled:!1},fontSize:14,scrollBeyondLastLine:!1,tabSize:4,fixedOverflowWidgets:!0},n=monaco.editor.create(s("#input"),{...t,value:await B()}),a=monaco.editor.create(s("#js"),{...t,value:"",readOnly:!0,language:"javascript"}),d=monaco.editor.create(s("#dts"),{...t,value:"",readOnly:!0});matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>monaco.editor.setTheme(L()));let M=o=>o.category==="error"?monaco.MarkerSeverity.Error:o.category==="warning"?monaco.MarkerSeverity.Warning:monaco.MarkerSeverity.Info;function A(o){if(monaco.editor.setModelMarkers(n.getModel(),"tsc",o.map(e=>({severity:M(e),message:e.message,code:`TS${e.code}`,startLineNumber:e.startLine+1,startColumn:e.startColumn+1,endLineNumber:e.endLine+1,endColumn:Math.max(e.endColumn+1,e.startLine===e.endLine?e.startColumn+2:1)}))),$.textContent=String(o.length),k.replaceChildren(...o.map(e=>{let i=document.createElement("li");i.className=e.category;let u=document.createElement("button");u.className="where",u.textContent=`${e.startLine+1}:${e.startColumn+1}`,u.addEventListener("click",()=>{n.setPosition({lineNumber:e.startLine+1,column:e.startColumn+1}),n.revealLineInCenter(e.startLine+1),n.focus()});let f=document.createElement("span");f.className="code",f.textContent=`TS${e.code}`;let y=document.createElement("span");return y.className="message",y.textContent=e.message,i.append(u,f,y),i})),o.length===0){let e=document.createElement("li");e.className="none",e.textContent="No errors",k.append(e)}}let h=0;async function p(){let o=++h;try{let e=await T({kind:"compile",code:n.getValue(),options:{strict:x.checked,target:C.value}});if(o!==h)return;A(e.diagnostics),a.setValue(e.js),d.setValue(e.dts),l.textContent=`Checked in ${e.milliseconds} ms`,l.classList.remove("bad")}catch(e){if(o!==h)return;l.textContent=`Compiler error: ${e.message}`,l.classList.add("bad")}}let w;function O(){clearTimeout(w),w=setTimeout(p,250)}n.onDidChangeModelContent(()=>{c.value&&n.getValue()!==m[c.value]&&(c.value=""),O()}),x.addEventListener("change",p),C.addEventListener("change",p),c.addEventListener("change",()=>{c.value&&(n.setValue(m[c.value]),history.replaceState(null,"",location.pathname))}),g.addEventListener("click",async()=>{let o=`${location.origin}${location.pathname}#code/${await H(n.getValue())}`;history.replaceState(null,"",o);try{await navigator.clipboard.writeText(o),g.textContent="Link copied"}catch{g.textContent="Link in address bar"}setTimeout(()=>g.textContent="Share",2e3)}),monaco.languages.registerHoverProvider("ts-inline",{async provideHover(o,e){if(!S||o!==n.getModel())return;let i=o.getWordAtPosition(e);if(i)try{let u=await T({kind:"hover",position:o.getOffsetAt(e)});return u?{range:new monaco.Range(e.lineNumber,i.startColumn,e.lineNumber,i.endColumn),contents:[{value:"```ts\n"+u+"\n```"}]}:void 0}catch{return}}});for(let o of document.querySelectorAll("[role=tab]"))o.addEventListener("click",()=>{for(let e of document.querySelectorAll("[role=tab]")){let i=e===o;e.setAttribute("aria-selected",String(i)),s(`#${e.getAttribute("aria-controls")}`).hidden=!i}a.layout(),d.layout()});p()});
