// @target: esnext
// @strict: true
// @noUncheckedIndexedAccess: true, false
// @declaration: true

// Each pair of functions is the same function, first with inline types and then with the types written outside of the
// pattern. Both have the same errors and the same types.

declare const u: string | undefined;
declare function v(): void;
declare let key: string;
declare let index: number;
declare const sym: unique symbol;
declare let anySymbol: symbol;
const lit = "q";

// A default that may be undefined
function a1({ a:: string | undefined = u }) { return a; }
function a2({ a = u }: { a?: string | undefined }) { return a; }

function a3([a: string | undefined = u]) { return a; }
function a4([a = u]: [(string | undefined)?]) { return a; }

function a5({ o: { a:: string | undefined = u } }) { return a; }
function a6({ o: { a = u } }: { o: { a?: string | undefined } }) { return a; }

// A default of the wrong type
function b1({ a:: string = 1 }) { return a; } // error
function b2({ a = 1 }: { a?: string }) { return a; } // error

// A void default
function c1({ a:: void = v() }) { return a; } // error
function c2({ a = v() }: { a?: void }) { return a; } // error

function c3({ a:: string | void = v() }) { return a; } // error
function c4({ a = v() }: { a?: string | void }) { return a; } // error

// A default that refers to its own binding
function d1({ a:: () => any = () => a }) {} // error
function d2({ a = () => a }: { a?: () => any }) {} // error

const { d3:: number = d3 } = {} as { d3?: number }; // error
const { d4 = d4 }: { d4?: number } = {}; // error

// A computed name that is not known
function e1({ [key]: x: number }) { return x; }
function e2({ [key]: x }: { [key]: number }) { return x; }
e1({ a: 1 });
e2({ a: 1 });
e1({ a: "" }); // error
e2({ a: "" }); // error

// A computed name that is not known, beside other properties
function f1({ [key]: x: number, id:: string }) { return x; }
function f2({ [key]: x, id }: { [key]: number; id: string }) { return x; }
f1({ id: "", a: 1 });
f2({ id: "", a: 1 });
f1({ id: "", a: true }); // error
f2({ id: "", a: true }); // error

function f3({ [index]: x: number, id:: string, 0: y: boolean }) { return x; }
function f4({ [index]: x, id, 0: y }: { [index]: number; id: string; 0: boolean }) { return x; }
f3({ id: "", 0: true, 1: 1 });
f4({ id: "", 0: true, 1: 1 });

// Variables
const { g1:: string | undefined = u, [key]: g2: string } = {} as { g1?: string, [key: string]: string | undefined }; // error
const { g3 = u, [key]: g4 }: { g3?: string | undefined, [key]: string } = {} as { g3?: string, [key: string]: string | undefined }; // error
export const { h1:: string | undefined = u } = {} as { h1?: string };
export const { h2 = u }: { h2?: string | undefined } = {};

// A type that is a union because of its rest
type Shape = { kind: "a"; v: string } | { kind: "b"; v: number };
function i1({ kind:: "a" | "b", v:: string | number, ...rest: Shape }) { if (kind === "a") return v.length; return 0; }
function i2({ kind, v, ...rest }: { kind: "a" | "b"; v: string | number } & Shape) { if (kind === "a") return v.length; return 0; }

// A binding that may be missing
function j1({ a:?: string, b:: { c: string } | undefined }) { return a.length + b.c.length; } // error
function j2({ a, b }: { a?: string; b: { c: string } | undefined }) { return a.length + b.c.length; } // error

// Types that refer to the bindings beside them
function k1({ a:: string, b:: typeof a }) { return b; }
function k2({ a, b }: { a: string; b: typeof a }) { return b; }
function k3([a: string, b: typeof a]) { return b; } // error
function k4([a, b]: [string, typeof a]) { return b; } // error

// Exported functions
export function l1({ a:: string | undefined = u, [key]: x: number }) { return { a, x }; }
export function l2({ a = u, [key]: x }: { a?: string | undefined; [key]: number }) { return { a, x }; }
export function l3({ [lit]: x: number, [sym]: y: string, ["z"]: z: boolean }) { return { x, y, z }; }
export function l4({ [lit]: x, [sym]: y, ["z"]: z }: { [lit]: number; [sym]: string; ["z"]: boolean }) { return { x, y, z }; }
export function l5({ [index]: x: number, a: { [key]: y: string } }) { return { x, y }; }
export function l6({ [index]: x, a: { [key]: y } }: { [index]: number; a: { [key]: string } }) { return { x, y }; }
export const { [key]: l7: string } = {} as Record<string, string>;
export const { [key]: l8 }: { [key]: string } = {} as Record<string, string>;
export function l9({ [key]: x: string, ...r: { a: string } }) { return { x, r }; }
export function l10({ [key]: x, ...r }: { [key]: string } & { a: string }) { return { x, r }; }

// Context for the default of a nested pattern
type K = "a" | "b";
function m1([{ k:: K } = { k: "a" }]) {} // error
function m2([{ k } = { k: "a" }]: [{ k: K }?]) {} // error
function m3([[x: K] = ["a"]]) {} // error
function m4([[x] = ["a"]]: [[K]?]) {} // error
function m5([{ f:: (n: number) => void } = { f: n => {} }]) {} // error
function m6([{ f } = { f: n => {} }]: [{ f: (n: number) => void }?]) {} // error
function m7({ p: { k:: K } = { k: "a" } }) {}
function m8({ p: { k } = { k: "a" } }: { p?: { k: K } }) {}
function m9({ p: [x: K] = ["a"], q: { f:: (n: number) => void } = { f: n => {} } }) {}
function m10({ p: [x] = ["a"], q: { f } = { f: n => {} } }: { p?: [K]; q?: { f: (n: number) => void } }) {}
function m11({ [key]: f: (n: number) => void = n => {} }) {} // error
function m12({ [key]: f = n => {} }: { [key]: (n: number) => void }) {} // error

// Extra properties beside a computed name
function n1({ [index]: x: number }) {}
function n2({ [index]: x }: { [index]: number }) {}
n1({ 0: 1, extra: 1 }); // error
n2({ 0: 1, extra: 1 }); // error
function n3({ [anySymbol]: x: number, id:: string }) {}
function n4({ [anySymbol]: x, id }: { [anySymbol]: number; id: string }) {}
n3({ id: "", extra: 1 }); // error
n4({ id: "", extra: 1 }); // error
const { [index]: n5: number } = { 0: 1, extra: 1 }; // error
const { [index]: n6 }: { [index]: number } = { 0: 1, extra: 1 }; // error
function n7({ [key]: x: number }) {}
function n8({ [key]: x }: { [key]: number }) {}
n7({ extra: 1 });
n8({ extra: 1 });
