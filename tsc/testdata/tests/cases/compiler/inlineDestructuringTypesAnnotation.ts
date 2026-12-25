// @target: esnext
// @strict: true
// @declaration: true

declare const anyObj: any;
type Id = string;

// A default is contextually typed by the inline type of its binding
const { tup:: [number, string] = [1, "a"] } = anyObj;
const { cb:: (x: number) => void = (x) => {} } = anyObj;
function c1({ cb:: (x: number) => void = (x) => {} }) {}
function c2({ cb:: (x: number) => void = (x) => {} }: { cb?: () => void }) {}
function c3({ cb:: (x: number) => void = (x) => {}, other = 1 }) {}

// An untyped object rest takes the properties that are left over
function r1({ a:: string, ...rest }) { return rest; }
r1({ a: "", extra: 1 });
function r2({ a:: string, ...rest }: { a: string; b: number }) { return rest; }
const r3: (o: { a: string; b: number }) => void = ({ a:: string, ...rest }) => { rest.b; };

// The elements of a partly typed pattern may refer to one another
const [p, q = p + 1, r: string] = [2, 3, "hi"];
declare const maybeObj: { a?: number } | undefined;
const { a:: number = 1 } = maybeObj || {};
const { a2:: number, b2:: string = "" } = { a2: 1 };
const [x1: number, y1: string = ""] = [1];

// A renamed binding with an inline type is not an unused renaming
type F = ({ user: username: string }) => void;
interface I { m({ a: b: string }): void }
declare function amb({ a: b: string }): void;

// An assertion function has to be annotated by name, which destructured names are not when the type is written out
const { assertString:: (v: unknown) => asserts v is string } = anyObj;
declare const u: unknown;
assertString(u); // error
u.length; // error
function w1({ ok }: { ok: (v: unknown) => asserts v is string }, v: unknown) { ok(v); } // error

// Declaration emit keeps the inline types that were written
export const { id:: Id } = anyObj;
export const g1 = ({ a:: Id }): void => {};
export function g2({ a:: Id }): void {}
export class C {
    get x(): { a: Id } { return anyObj; }
    set x({ a:: Id }) {}
}

export const o1 = { m(p: ({ x:: Id }) => void) {} };
export function g3({ cb:: ({ x:: Id }) => void }) {}

// Computed property names
let key = "k";
declare function getKey(): string;
const sym: unique symbol = Symbol();
export function k1({ [key]: x: number }) {}
export function k2({ [getKey()]: x: number }) {}
export function k3({ [sym]: x: number }) {}
