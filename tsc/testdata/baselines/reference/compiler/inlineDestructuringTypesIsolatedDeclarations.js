//// [tests/cases/compiler/inlineDestructuringTypesIsolatedDeclarations.ts] ////

//// [inlineDestructuringTypesIsolatedDeclarations.ts]
declare const anyObj: any;
type Id = string;

export const { id:: Id } = anyObj;
export const g1 = ({ a:: Id }): void => {};
export function g2({ a:: Id }): void {}
export class C {
    get x(): { a: Id } { return anyObj; }
    set x({ a:: Id }) {}
}

// Optional bindings and repeated properties can be written from their syntax
export const { b:?: Id } = anyObj;
export function g3({ a: x: Id, a: y: Id }): void {}

// A computed name must be a literal or an entity name, as in a type literal
declare function getKey(): "k";
export function g4({ [getKey()]: x: number }): void {} // error
export function g5({ p: { [getKey()]: x: number } }): void {} // error
export function g6({ ["k"]: x: number }): void {}
declare const k: "k";
export function g7({ [k]: x: number }): void {}
export function g8({ [k]: x }: { [k]: number }): void {}
export function g9({ [getKey()]: x }: { [getKey()]: number }): void {} // error

// A variable is declared like one with the type written out
interface Props { a: string; b: number }
declare const p: Props;
export const { a: v1: string, ...v2: Props } = p;
export const { a: w1, ...w2 }: { a: string } & Props = p;
export const { a: v3: string = "", ...v4: Props } = p; // error, the type of 'v4' is computed

// The type of a binding with a default depends on its default, as it does with the type written outside of the pattern
declare const maybe: string | undefined;
export const { d1:: string | undefined = maybe } = {} as { d1?: string }; // error
export const { d2 = maybe }: { d2?: string | undefined } = {}; // error


//// [inlineDestructuringTypesIsolatedDeclarations.js]
export const { id: , Id } = anyObj;
export const g1 = ({ a: , Id }) => { };
export function g2({ a: , Id }) { }
export class C {
    get x() { return anyObj; }
    set x({ a: , Id }) { }
}
// Optional bindings and repeated properties can be written from their syntax
export const { b: , Id } = anyObj;
export function g3({ a: x, Id, a: y, Id }) { }
export function g4({ [getKey()]: x, number }) { } // error
export function g5({ p: { [getKey()]: x, number } }) { } // error
export function g6({ ["k"]: x, number }) { }
export function g7({ [k]: x, number }) { }
export function g8({ [k]: x }) { }
export function g9({ [getKey()]: x }) { } // error
export const { a: v1, string, ...v2: Props } = p;
export const { a: w1, ...w2 } = p;
export const { a: v3, string = "", ...v4: Props } = p; // error, the type of 'v4' is computed
export const { d1: , string };
 | undefined;
maybe;
{ }
as;
{
    d1 ?  : string;
}
; // error
export const { d2 = maybe } = {}; // error
