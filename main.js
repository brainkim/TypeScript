var y=(t=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(t,{get:(n,o)=>(typeof require<"u"?require:n)[o]}):t)(function(t){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+t+'" is not supported')});var m={Basics:`// A binding element can carry its own type.
// \`{ a:: T }\` is \`{ a: b: T }\` with the rename left out.

interface ConnectOptions {
    timeout?: number;
    secure?: boolean;
}

export function connect({
    host:: string,
    port = 5432,
    user: username: string,
    password:?: string,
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
    label:: string,
    onClick:: () => void,
    disabled:?: boolean,
}) {
    return <button onClick={onClick} disabled={disabled}>{label}</button>;
}

export function Counter({
    initial = 0,
    step = 1,
    children:?: ReactNode,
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
    href:: string,
    external:?: boolean,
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
`,"Request handlers":`// Handlers take apart a large request or event object
// and use only a few of its properties.

interface User { id: string; name: string; email: string }
declare const users: {
    get(id: string): Promise<User | undefined>;
    update(id: string, patch: Partial<User>): Promise<User>;
};

// A serverless function. The event has dozens of properties;
// the handler names and types only the ones it reads.
export async function handler({
    pathParameters: { id:: string },
    headers: { authorization:?: string },
    body:: string | null,
}) {
    if (!authorization) return { statusCode: 401, body: "" };
    const patch: Partial<User> = JSON.parse(body ?? "{}");
    return { statusCode: 200, body: JSON.stringify(await users.update(id, patch)) };
}

// A file-based route handler. Its second argument holds the route parameters.
export async function GET(request: Request, { params: { id:: string } }) {
    const user = await users.get(id);
    return user ? Response.json(user) : new Response(null, { status: 404 });
}

// Middleware that wraps a handler and passes the rest of the context through.
export function withUser<Context>(
    next: (user: User, context: Context) => Promise<Response>,
) {
    return async ({ userId:: string, ...context: Context }) => {
        const user = await users.get(userId);
        return user ? next(user, context as Context) : new Response(null, { status: 401 });
    };
}

// A queue consumer that reads two levels down.
export async function onMessage({
    message: { id: messageId: string, attributes: { retries:: number = 0 } },
    ack:: () => Promise<void>,
}) {
    console.log(\`message \${messageId}, attempt \${retries + 1}\`);
    await ack();
}
`,"Options objects":`// Constructors and utilities that take an options object with defaults.

// A client constructor: required, optional, renamed and defaulted options.
export class ApiClient {
    readonly #baseUrl: string;
    readonly #headers: Record<string, string>;
    readonly #timeout: number;
    readonly #fetch: typeof fetch;

    constructor({
        baseUrl:: string,
        token:?: string,
        timeout: timeoutMs: number = 10_000,
        fetch: fetchImpl: typeof fetch = globalThis.fetch,
    }) {
        this.#baseUrl = baseUrl;
        this.#headers = token ? { authorization: \`Bearer \${token}\` } : {};
        this.#timeout = timeoutMs;
        this.#fetch = fetchImpl;
    }

    async get<T>(path: string, { query:: Record<string, string> = {}, signal:?: AbortSignal } = {}) {
        const url = \`\${this.#baseUrl}\${path}?\${new URLSearchParams(query)}\`;
        const response = await this.#fetch(url, {
            headers: this.#headers,
            signal: signal ?? AbortSignal.timeout(this.#timeout),
        });
        return (await response.json()) as T;
    }
}

const client = new ApiClient({ baseUrl: "https://api.example.com", timeout: 5000 });

// A generic utility whose options are all optional, so the object is too.
export async function retry<T>(
    task: (attempt: number) => Promise<T>,
    {
        retries:: number = 3,
        delay:: (attempt: number) => number = attempt => 2 ** attempt * 100,
        shouldRetry:: (error: unknown) => boolean = () => true,
    } = {},
): Promise<T> {
    for (let attempt = 0; ; attempt++) {
        try {
            return await task(attempt);
        }
        catch (error) {
            if (attempt >= retries || !shouldRetry(error)) throw error;
            await new Promise(resolve => setTimeout(resolve, delay(attempt)));
        }
    }
}

retry(() => client.get<{ ok: boolean }>("/health"), { retries: 5 });

// A misspelled option is caught, as with any annotation.
retry(() => client.get("/health"), { retires: 5 });
`,Tuples:`// Array elements have no rename slot, so the type follows the binding,
// as in a named tuple member.

export function span([start: number, end?: number, ...rest: string[]]) {
    return { start, end, rest };
}

span([0]);
span([0, 10, "a", "b"]);

// Points and ranges are often passed as pairs.
export function distance([x1: number, y1: number], [x2: number, y2: number]) {
    return Math.hypot(x2 - x1, y2 - y1);
}

export function clamp(value: number, [min: number, max: number] = [0, 1]) {
    return Math.min(max, Math.max(min, value));
}

// Rows from a CSV file or a database driver.
export function parseRow([id: string, name: string, score: string = "0"]) {
    return { id: Number(id), name, score: Number(score) };
}

// Command-line arguments: a command and whatever follows it.
export function main([command?: string, ...args: string[]]) {
    switch (command) {
        case "build": return build(args);
        default: return help();
    }
}
declare function build(args: string[]): void;
declare function help(): void;

// Variables can be typed in place too.
interface Post { id: number; title: string }
declare function getPosts(): Promise<Post[]>;
declare function getCount(): Promise<number>;

export async function load() {
    const [posts: readonly Post[], count: number] = await Promise.all([getPosts(), getCount()]);
    return { posts, count };
}

// A hook-style pair.
declare function useState<S>(initial: S): [S, (next: S) => void];
const [open: boolean, setOpen: (next: boolean) => void] = useState(false);
`,Overloads:`// The overloads of a function or constructor can be written in the same
// shape as its implementation.

declare function readBytes(path: string): Promise<Uint8Array>;

export function readFile({ path:: string, encoding:: "utf8" }): Promise<string>;
export function readFile({ path:: string, encoding:?: null }): Promise<Uint8Array>;
export async function readFile({ path:: string, encoding:?: "utf8" | null }): Promise<string | Uint8Array> {
    const bytes = await readBytes(path);
    return encoding ? new TextDecoder().decode(bytes) : bytes;
}

export const text = readFile({ path: "/notes.txt", encoding: "utf8" });
export const bytes = readFile({ path: "/image.png" });

export class Color {
    constructor({ hex:: string });
    constructor({ r:: number, g:: number, b:: number });
    constructor({ hex:?: string, r:: number = 0, g:: number = 0, b:: number = 0 }) {
        if (hex) [r, g, b] = [0, 2, 4].map(i => parseInt(hex.slice(1 + i, 3 + i), 16));
        this.rgb = [r, g, b];
    }
    rgb: [number, number, number];
}

new Color({ hex: "#ff8800" });
new Color({ r: 255, g: 136, b: 0 });
// Mixing the two shapes matches neither overload.
new Color({ hex: "#ff8800", r: 255 });
`,"Renames and keys":`// \`{ key: name: Type }\` renames and types in one place.

export function rename({ id: userId: number, "first name": first: string }) {
    return [userId, first];
}

// Optional and defaulted renames.
export function optional({ timeout: ms?: number, mode: m: "fast" | "safe" = "safe" }) {
    return [ms, m];
}

// Numeric and computed keys work as they do in a rename today.
const key = "kind";
export function keys({ 0: head: string, [key]: kind: "a" | "b" }) {
    return [head, kind];
}

// Spacing and comments between the colons are allowed;
// \`{ a:: T }\` is just \`{ a: b: T }\` with \`b\` left out.
export function spaced({ a : : string, b : /* same name */ : number }) {
    return [a, b];
}
`,Nested:`// Patterns nest, and a nested pattern can have a type of its own.

// Objects inside objects. The intermediate property gets no name,
// only its contents are bound.
export function render({
    user: {
        name:: string,
        address: { city:: string, zip:?: string },
    },
    theme:: "light" | "dark" = "light",
}) {
    return \`\${name} in \${city} (\${zip ?? "?"}), \${theme}\`;
}

render({ user: { name: "Ada", address: { city: "London" } } });

// Arrays inside objects, and objects inside arrays.
export function plot({
    origin: [x: number, y: number],
    points: [
        { label:: string, value:: number },
        ...rest: { label: string; value: number }[]
    ],
}) {
    return [x, y, label, value, rest.length];
}

// A nested pattern with a default for the whole object.
export function config({
    db: { host = "localhost", port = 5432 } = {},
}) {
    return \`\${host}:\${port}\`;
}

config({});

// A nested pattern can also be typed as a whole, \`{ key: { ... }: Type }\`,
// and its bindings are then checked against that type.
interface Address { city: string; zip?: string }
export function ship({ to: { city:: string, zip }: Address }) {
    return [city, zip];
}

// Deep nesting gets dense quickly.
export function deep({ a: { b: { c: [d: number, { e:: string }] } } }) {
    return [d, e];
}
`,Mixed:`// Inline types can be combined with a type on the whole pattern.
// Each binding must be consistent with what it destructures.

interface Props {
    title: string;
    count: number;
    onClose?: () => void;
}

// \`title\` is widened by its inline type; \`count\` comes from Props.
export function Card({ title:: string | undefined, count, onClose }: Props) {
    return [title, count, onClose] as const;
}

// An inline type that contradicts the annotation is an error.
export function Broken({ count:: string }: Props) {}

// Variables take the rest of their types from the initializer.
export const { title:: string | undefined, count } = { title: "Hello", count: 3 };
`,Inference:`// In a callback, unannotated bindings come from the context.

declare function on(
    event: "move",
    handler: (e: { x: number; y: number; target: Element }) => void,
): void;

on("move", ({ x:: number, y, target }) => {
    target.textContent = String(x + y);
});

// A pattern that types every binding acts as the parameter's annotation,
// so generic inference can read it.

declare function define<T>(render: (props: T) => void): (props: T) => void;

export const Greeting = define(({ name:: string, excited:?: boolean }) => {});

Greeting({ name: "world" });
Greeting({ name: 42 });
`,"Kitchen sink":`// Every form of inline type, in every place one is allowed.
// The left side shows what each one declares, written without them.

interface Extra { extra?: boolean }
const literalKey = "literal";
declare const stringKey: string;
declare const uniqueKey: unique symbol;

// \u2500\u2500\u2500 Object binding elements \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export function objectElements({
    shorthand:: string,
    shorthandOptional:?: string,
    shorthandDefault:: number = 0,
    property: renamed: string,
    property2: renamedOptional?: string,
    property3: renamedDefault: number = 1,
    "quoted key": quoted: boolean,
    0: numericKey: bigint,
    [literalKey]: computedKey: symbol,
    [uniqueKey]: uniqueSymbolKey: Date,
    inferredFromDefault = "",
    callback:: (value: string) => void,
    self:: typeof shorthand,
}) {}

// A computed key that is not a literal declares an index signature.
export function computedIndex({ [stringKey]: indexed: number }) {}

// \u2500\u2500\u2500 Nested object patterns \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export function nestedObjects({
    nested: { inner:: string, innerOptional:?: number },
    typedAsAWhole: { a, b }: { a: string; b: number },
    defaulted: { flag:: boolean } = { flag: false },
    deep: { deeper: { deepest:: string } },
    tuple: [first: number, second?: number],
}) {}

// \u2500\u2500\u2500 Object rest \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export function typedRest({ known:: string, ...rest: Extra }) {}
export function onlyRest({ ...rest: Extra }) {}
export function genericRest<T>({ id:: string, ...rest: Omit<T, "id"> }) {}

// \u2500\u2500\u2500 Array binding elements \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export function arrayElements([
    element: string,
    optional?: number,
    defaulted: boolean = false,
    ,
    { inObject:: string },
    [inArray: number, inArrayOptional?: number],
    ...rest: Date[]
]) {}

// A rest element can itself be a pattern, with or without its own type.
export function restPattern([head: string, ...[second: number, ...more: boolean[]]]) {}
export function typedRestPattern([...[only: string]: [string]]) {}

// \u2500\u2500\u2500 Defaults for the whole pattern \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export function wholeDefault({ verbose:: boolean = false } = {}) {}
export function wholeArrayDefault([x: number, y: number] = [0, 0]) {}

// \u2500\u2500\u2500 Where a pattern can appear \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export function declaration({ a:: string }) {}
export const expression = function ({ a:: string }) {};
export const arrow = ({ a:: string }) => a;
export const asyncArrow = async ([x: number]) => x;
export function* generator({ count:: number }) { yield count; }
export function generic<T>({ value:: T, list:: T[] = [] }) { return [value, ...list]; }
export function withThis(this: { name: string }, { greeting:: string }) {}
export function restParameter(...[name: string, age?: number]) {}

export class Positions {
    constructor({ a:: string }) {}
    method({ a:: string }) {}
    static create([x: number]) {}
    get value() { return { a: "" }; }
    set value({ a:: string }) {}
    #privateMethod({ a:: string }) {}
}

export const objectLiteral = {
    method({ a:: string }) {},
    arrow: ({ a:: string }) => a,
};

export function overloaded({ a:: string }): string;
export function overloaded({ a:: number }): number;
export function overloaded({ a:: string | number }) { return a; }

// \u2500\u2500\u2500 Variables \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

declare function load(): any;

export const { v1:: string, v2: renamedVariable: number = 0, ...variableRest: Extra } = load();
export let [t1: string, ...tupleRest: number[]] = ["", 1, 2];
export var { outer: { inner:: boolean } } = load();
`,"Where it's not allowed":`// An inline type declares the type of a binding,
// so it needs a function body that has the binding. These are errors:

// Function types and signatures in types.
type Handler = ({ id:: string }) => void;
interface Service {
    get({ id:: string }): void;
}

// Ambient declarations and abstract methods.
declare function externalApi({ id:: string }): void;
abstract class Base {
    abstract run({ id:: string }): void;
}

// catch clauses and for...of heads, which have no annotations today either.
declare const items: { a: string }[];
try {} catch ({ message:: string }) {}
for (const { a:: string } of items) {}

// Optional rest elements.
function f([...rest?: string[]]) {}

// These are syntax errors. Uncomment one to see it
// (a syntax error hides the errors above).
// function g({ a?: string }) {}           // means \`{ a:?: string }\`
// function h([x:: number]) {}             // array elements have no rename
// let a: string; ({ a:: string } = { a: "" });
`};var j="https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs",i=t=>document.querySelector(t),u=i("#status"),k=i("#strict"),T=i("#target"),l=i("#example"),g=i("#share"),$=i("#error-count"),P=i("#errors"),S=new Worker(new URL("./worker.js",import.meta.url),{type:"module"}),q=0,x=new Map,M=!1;function A(t){let n=q++;return S.postMessage({...t,id:n}),new Promise((o,s)=>x.set(n,{resolve:o,reject:s}))}S.addEventListener("message",t=>{let n=t.data;if(n.kind==="progress"){let o=s=>(s/1e6).toFixed(1);u.textContent=n.compiling?"Starting the compiler\u2026":`Downloading the compiler\u2026 ${o(n.loaded)}${n.total?` of ${o(n.total)}`:""} MB`}else if(n.kind==="ready")M=!0,u.textContent="Ready";else if(n.kind==="fatal")u.textContent=`The compiler failed to load: ${n.message}`,u.classList.add("bad");else if(n.kind==="result"){let o=x.get(n.id);x.delete(n.id),n.error?o?.reject(new Error(n.error)):o?.resolve(n.result)}});async function N(t){let n=new Blob([t]).stream().pipeThrough(new CompressionStream("deflate-raw")),o=new Uint8Array(await new Response(n).arrayBuffer()),s="";for(let a of o)s+=String.fromCharCode(a);return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}async function U(t){let n=atob(t.replace(/-/g,"+").replace(/_/g,"/")),o=Uint8Array.from(n,a=>a.charCodeAt(0)),s=new Blob([o]).stream().pipeThrough(new DecompressionStream("deflate-raw"));return await new Response(s).text()}async function B(){let t=location.hash.match(/^#code\/(.+)$/);if(t)try{return l.value="",await U(t[1])}catch{}let n=Object.keys(m)[0];return l.value=n,m[n]}for(let t of Object.keys(m))l.add(new Option(t,t));function L(){return matchMedia("(prefers-color-scheme: dark)").matches?"vs-dark":"vs"}y.config({paths:{vs:j}});y(["vs/editor/editor.main"],async()=>{let t=await monaco.languages.getLanguages().find(r=>r.id==="typescript").loader();monaco.languages.register({id:"ts-inline"}),monaco.languages.setMonarchTokensProvider("ts-inline",t.language),monaco.languages.setLanguageConfiguration("ts-inline",t.conf);let n={language:"ts-inline",theme:L(),automaticLayout:!0,minimap:{enabled:!1},fontSize:14,scrollBeyondLastLine:!1,tabSize:4,fixedOverflowWidgets:!0},o=monaco.editor.createDiffEditor(i("#diff"),{...n,originalEditable:!1,renderSideBySide:!0,enableSplitViewResizing:!1,ignoreTrimWhitespace:!1,renderOverviewRuler:!1,hideUnchangedRegions:{enabled:!1},renderMarginRevertIcon:!1,renderGutterMenu:!1}),s=monaco.editor.createModel("","ts-inline");o.setModel({original:s,modified:monaco.editor.createModel(await B(),"ts-inline")});let a=o.getModifiedEditor(),w=monaco.editor.create(i("#js"),{...n,value:"",readOnly:!0,language:"javascript"}),v=monaco.editor.create(i("#dts"),{...n,value:"",readOnly:!0});matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>monaco.editor.setTheme(L()));let E=r=>r.category==="error"?monaco.MarkerSeverity.Error:r.category==="warning"?monaco.MarkerSeverity.Warning:monaco.MarkerSeverity.Info;function R(r){if(monaco.editor.setModelMarkers(a.getModel(),"tsc",r.map(e=>({severity:E(e),message:e.message,code:`TS${e.code}`,startLineNumber:e.startLine+1,startColumn:e.startColumn+1,endLineNumber:e.endLine+1,endColumn:Math.max(e.endColumn+1,e.startLine===e.endLine?e.startColumn+2:1)}))),$.textContent=String(r.length),P.replaceChildren(...r.map(e=>{let c=document.createElement("li");c.className=e.category;let d=document.createElement("button");d.className="where",d.textContent=`${e.startLine+1}:${e.startColumn+1}`,d.addEventListener("click",()=>{a.setPosition({lineNumber:e.startLine+1,column:e.startColumn+1}),a.revealLineInCenter(e.startLine+1),a.focus()});let f=document.createElement("span");f.className="code",f.textContent=`TS${e.code}`;let b=document.createElement("span");return b.className="message",b.textContent=e.message,c.append(d,f,b),c})),r.length===0){let e=document.createElement("li");e.className="none",e.textContent="No errors",P.append(e)}}let h=0;async function p(){let r=++h;try{let e=await A({kind:"compile",code:a.getValue(),options:{strict:k.checked,target:T.value}});if(r!==h)return;R(e.diagnostics),w.setValue(e.js),v.setValue(e.dts),s.getValue()!==e.rewritten&&s.setValue(e.rewritten),u.textContent=`Checked in ${e.milliseconds} ms`,u.classList.remove("bad")}catch(e){if(r!==h)return;u.textContent=`Compiler error: ${e.message}`,u.classList.add("bad")}}let C;function O(){clearTimeout(C),C=setTimeout(p,250)}a.onDidChangeModelContent(()=>{l.value&&a.getValue()!==m[l.value]&&(l.value=""),O()}),k.addEventListener("change",p),T.addEventListener("change",p),l.addEventListener("change",()=>{l.value&&(s.setValue(""),a.setValue(m[l.value]),history.replaceState(null,"",location.pathname))}),g.addEventListener("click",async()=>{let r=`${location.origin}${location.pathname}#code/${await N(a.getValue())}`;history.replaceState(null,"",r);try{await navigator.clipboard.writeText(r),g.textContent="Link copied"}catch{g.textContent="Link in address bar"}setTimeout(()=>g.textContent="Share",2e3)}),monaco.languages.registerHoverProvider("ts-inline",{async provideHover(r,e){if(!M||r!==a.getModel())return;let c=r.getWordAtPosition(e);if(c)try{let d=await A({kind:"hover",position:r.getOffsetAt(e)});return d?{range:new monaco.Range(e.lineNumber,c.startColumn,e.lineNumber,c.endColumn),contents:[{value:"```ts\n"+d+"\n```"}]}:void 0}catch{return}}});for(let r of document.querySelectorAll("[role=tab]"))r.addEventListener("click",()=>{for(let e of document.querySelectorAll("[role=tab]")){let c=e===r;e.setAttribute("aria-selected",String(c)),i(`#${e.getAttribute("aria-controls")}`).hidden=!c}w.layout(),v.layout()});p()});
