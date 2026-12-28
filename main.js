var y=(r=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(r,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):r)(function(r){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+r+'" is not supported')});var m={Basics:`// A binding element can carry its own type.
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
`,Arrays:`// An array pattern is a tuple type: \`[head: string]\` is \`[string]\`.

const stock: Record<string, number> = { apples: 3, pears: 0 };

export const labels = Object.entries(stock).map(([name: string, count: number]) => \`\${name}: \${count}\`);
export const inStock = Object.entries(stock).filter(([, count: number]) => count > 0);

export function first([head: string]) {
    return head;
}
first(["a"]);

// Extra or missing elements are errors, as with any tuple.
first(["a", "b", "c"]);
first([]);

// \`?\` or a default allows a missing element, and a rest allows more.
export function firstOr([head?: string, second: string = "none", ...rest: string[]]) {
    return head ?? second;
}
declare const words: string[];
firstOr(words);
firstOr([]);

// A variable is checked the same way, so an array that might be empty needs both.
export const [key?: string, ...values: string[]] = "a=b".split("=");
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
// An inline type is the type of its variable, and the value it gets from
// the outer type is checked against it. Callers see only the outer type.
// (The "Without inline types" tab leaves these inline types out.)

interface Props {
    title: string;
    count: number;
    onClose?: () => void;
}

// \`title\` can be set to undefined in the body; \`count\` comes from Props.
export function Card({ title:: string | undefined, count, onClose }: Props) {
    const heading = title.toUpperCase(); // a string at first, as Props says
    if (count === 0) title = undefined;
    return [heading, title, count, onClose] as const;
}

// An inline type that contradicts the annotation is an error.
export function Broken({ count:: string }: Props) {}

// Variables take the rest of their types from the initializer.
export const { title:: string | undefined, count } = { title: "Hello", count: 3 };
`,Inference:`// In a callback, bindings without a type get one from the context.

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
// The "Without inline types" tab shows what each one declares, written without them.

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
export function genericRest<T>({ id:: string, ...rest: T }) { return rest; }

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
`,Errors:`// Places where inline types are not allowed, then ordinary type errors.

// A function with no body binds nothing, so there is nothing to annotate.
type Handler = ({ id:: string }) => void;
type Constructor = new ({ id:: string }) => object;
interface Service {
    get({ id:: string }): void;
}
abstract class Base {
    abstract run({ id:: string }): void;
}

// Neither \`declare\` nor .d.ts files can use them.
declare function externalApi({ id:: string }): void;
declare const { version:: string };

// catch clauses and for...of heads, which have no annotations today either.
try {} catch ({ message:: string }) {}
for (const { a:: string } of [{ a: "" }]) {}

// Optional rest elements.
function f([...rest?: string[]]) {}

// An array rest that isn't an array.
function join([...parts: string]) {}

// \`?\` with a default, which already makes the property optional.
function retry({ attempts:?: number = 3 }) {}

// The rest are ordinary type errors.

// A default of the wrong type.
function connect({ port:: number = "80" }) {}

// A default that may be undefined, as in \`const host: string = envHost\`.
declare const envHost: string | undefined;
function listen({ host:: string = envHost }) {}

// A value or an outer type that doesn't match.
const { a:: number } = { a: "" };
function show({ a:: number }: { a: string }) {}

// A binding with no type, and nothing to infer it from.
function partial({ a:: string, b }) {}

// A missing property, and an array that may be too short.
function point({ x:: number, y:: number }) {}
point({ x: 1 });
const [first: string] = "a b".split(" ");

// These are syntax errors. Uncomment one to see it
// (a syntax error hides the errors above).

// The \`?\` goes after the first colon.
// function g({ a?: string }) {}            // means \`{ a:?: string }\`

// \`::\` and \`:?:\` follow only a property name in an object pattern.
// Everywhere else, one colon is enough.
// function h1([x:: number]) {}             // array elements have no rename
// function h2([x:?: number]) {}            // means \`[x?: number]\`
// function h3({ a: b:: string }) {}        // \`b\` is the rename
// function h4({ ...rest:: object }) {}     // a rest has no rename
// function h5(id:: string) {}              // nor does a parameter
// let h6:: string = "";                    // or a variable

// Assignments and object literals have no inline types.
// let a: string; ({ a:: string } = { a: "" });
// console.log({ a: b: string });
`};var M="https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs",s=r=>document.querySelector(r),l=s("#status"),k=s("#strict"),C=s("#target"),c=s("#example"),g=s("#share"),R=s("#error-count"),T=s("#errors"),L=new Worker(new URL("./worker.js",import.meta.url),{type:"module"}),$=0,x=new Map,S=!1;function A(r){let e=$++;return L.postMessage({...r,id:e}),new Promise((t,a)=>x.set(e,{resolve:t,reject:a}))}L.addEventListener("message",r=>{let e=r.data;if(e.kind==="progress"){let t=a=>(a/1e6).toFixed(1);l.textContent=e.compiling?"Starting the compiler\u2026":`Downloading the compiler\u2026 ${t(e.loaded)}${e.total?` of ${t(e.total)}`:""} MB`}else if(e.kind==="ready")S=!0,l.textContent="Ready";else if(e.kind==="fatal")l.textContent=`The compiler failed to load: ${e.message}`,l.classList.add("bad");else if(e.kind==="result"){let t=x.get(e.id);x.delete(e.id),e.error?t?.reject(new Error(e.error)):t?.resolve(e.result)}});async function N(r){let e=new Blob([r]).stream().pipeThrough(new CompressionStream("deflate-raw")),t=new Uint8Array(await new Response(e).arrayBuffer()),a="";for(let d of t)a+=String.fromCharCode(d);return btoa(a).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}async function q(r){let e=atob(r.replace(/-/g,"+").replace(/_/g,"/")),t=Uint8Array.from(e,d=>d.charCodeAt(0)),a=new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate-raw"));return await new Response(a).text()}async function U(){let r=location.hash.match(/^#code\/(.+)$/);if(r)try{return c.value="",await q(r[1])}catch{}let e=Object.keys(m)[0];return c.value=e,m[e]}for(let r of Object.keys(m))c.add(new Option(r,r));function P(){return matchMedia("(prefers-color-scheme: dark)").matches?"vs-dark":"vs"}y.config({paths:{vs:M}});y(["vs/editor/editor.main"],async()=>{let r=await monaco.languages.getLanguages().find(o=>o.id==="typescript").loader();monaco.languages.register({id:"ts-inline"}),monaco.languages.setMonarchTokensProvider("ts-inline",r.language),monaco.languages.setLanguageConfiguration("ts-inline",r.conf);let e={language:"ts-inline",theme:P(),automaticLayout:!0,minimap:{enabled:!1},fontSize:14,scrollBeyondLastLine:!1,tabSize:4,fixedOverflowWidgets:!0},t=monaco.editor.create(s("#input"),{...e,value:await U()}),a=monaco.editor.create(s("#rewritten"),{...e,value:"",readOnly:!0}),d=monaco.editor.create(s("#js"),{...e,value:"",readOnly:!0,language:"javascript"}),w=monaco.editor.create(s("#dts"),{...e,value:"",readOnly:!0});matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>monaco.editor.setTheme(P()));let E=o=>o.category==="error"?monaco.MarkerSeverity.Error:o.category==="warning"?monaco.MarkerSeverity.Warning:monaco.MarkerSeverity.Info;function O(o){if(monaco.editor.setModelMarkers(t.getModel(),"tsc",o.map(n=>({severity:E(n),message:n.message,code:`TS${n.code}`,startLineNumber:n.startLine+1,startColumn:n.startColumn+1,endLineNumber:n.endLine+1,endColumn:Math.max(n.endColumn+1,n.startLine===n.endLine?n.startColumn+2:1)}))),R.textContent=String(o.length),T.replaceChildren(...o.map(n=>{let i=document.createElement("li");i.className=n.category;let u=document.createElement("button");u.className="where",u.textContent=`${n.startLine+1}:${n.startColumn+1}`,u.addEventListener("click",()=>{t.setPosition({lineNumber:n.startLine+1,column:n.startColumn+1}),t.revealLineInCenter(n.startLine+1),t.focus()});let f=document.createElement("span");f.className="code",f.textContent=`TS${n.code}`;let b=document.createElement("span");return b.className="message",b.textContent=n.message,i.append(u,f,b),i})),o.length===0){let n=document.createElement("li");n.className="none",n.textContent="No errors",T.append(n)}}let h=0;async function p(){let o=++h;try{let n=await A({kind:"compile",code:t.getValue(),options:{strict:k.checked,target:C.value}});if(o!==h)return;O(n.diagnostics),d.setValue(n.js),w.setValue(n.dts),a.getValue()!==n.rewritten&&a.setValue(n.rewritten),l.textContent=`Checked in ${n.milliseconds} ms`,l.classList.remove("bad")}catch(n){if(o!==h)return;l.textContent=`Compiler error: ${n.message}`,l.classList.add("bad")}}let v;function j(){clearTimeout(v),v=setTimeout(p,250)}t.onDidChangeModelContent(()=>{c.value&&t.getValue()!==m[c.value]&&(c.value=""),j()}),k.addEventListener("change",p),C.addEventListener("change",p),c.addEventListener("change",()=>{c.value&&(t.setValue(m[c.value]),history.replaceState(null,"",location.pathname))}),g.addEventListener("click",async()=>{let o=`${location.origin}${location.pathname}#code/${await N(t.getValue())}`;history.replaceState(null,"",o);try{await navigator.clipboard.writeText(o),g.textContent="Link copied"}catch{g.textContent="Link in address bar"}setTimeout(()=>g.textContent="Share",2e3)}),monaco.languages.registerHoverProvider("ts-inline",{async provideHover(o,n){if(!S||o!==t.getModel())return;let i=o.getWordAtPosition(n);if(i)try{let u=await A({kind:"hover",position:o.getOffsetAt(n)});return u?{range:new monaco.Range(n.lineNumber,i.startColumn,n.lineNumber,i.endColumn),contents:[{value:"```ts\n"+u+"\n```"}]}:void 0}catch{return}}});for(let o of document.querySelectorAll("[role=tab]"))o.addEventListener("click",()=>{for(let n of document.querySelectorAll("[role=tab]")){let i=n===o;n.setAttribute("aria-selected",String(i)),s(`#${n.getAttribute("aria-controls")}`).hidden=!i}a.layout(),d.layout(),w.layout()});p()});
