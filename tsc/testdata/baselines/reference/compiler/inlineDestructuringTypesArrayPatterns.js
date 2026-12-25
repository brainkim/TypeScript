//// [tests/cases/compiler/inlineDestructuringTypesArrayPatterns.ts] ////

//// [inlineDestructuringTypesArrayPatterns.ts]
declare const xs: string[];
declare const pair: [string, number];

// An array pattern gives a tuple type, so further elements are errors, as with an untyped '[a]'
export function one([a: string]) {}
one([""]);
one(pair); // error
one(["", 1]); // error
export function untyped([a = ""]) {}
untyped(pair); // error
one([1]); // error

// A missing element is an error unless the binding is optional or has a default
one([]); // error
one(xs); // error
export function optional([a?: string]) {}
optional([]);
optional(xs); // error
optional(pair); // error
optional([1]); // error
export function withDefault([a: string = ""]) {}
withDefault([]);
withDefault(xs); // error

// A rest element types the further elements
export function rest([a: string, ...bs: number[]]) {}
rest(["", 1, 2]);
rest(["", ""]); // error
export function open([a?: string, ...rest: unknown[]]) {}
open(xs);
open(pair);

// Holes and nested patterns
export function hole([, b: number]) {}
hole(pair);
export function nested([[a: string], { b:: number }]) {}
nested([[""], { b: 1 }]);
nested([["", 1], { b: 1 }]); // error

// As with '[a]: [string]', a readonly array is not accepted
declare const readonlyOne: readonly [string];
one(readonlyOne); // error

// The elements of a rest parameter are arguments
export function args(...[a: string, b?: number]) {}
args("");
args("", 1);
args("", 1, true); // error

// The same type written out behaves the same
export function written([a]: [string]) {}
written(pair); // error
written(["", 1]); // error
written([1]); // error
written([]); // error
written(xs); // error

// The first overload that matches is chosen, and '[a: string]' does not match longer arrays
export function over([a: string]): 1;
export function over([a: string, b: string]): 2;
export function over([a: string, b?: unknown]): 1 | 2 { return b === undefined ? 1 : 2; }
export const overloaded: 2 = over(["", ""]);

// Callbacks
Object.entries({ x: 1 }).map(([key: string]) => key); // error
Object.entries({ x: 1 }).map(([key]: [string]) => key); // error
Object.entries({ x: 1 }).map(([key: string, _]) => key);
Object.entries({ x: 1 }).map(([key: string, value]) => value.toFixed());
declare function call(cb: (x: string[]) => void): void;
call(([a: string]) => {}); // error
call(([a?: string]) => {}); // error
call(([a?: string, b]) => {});
call(([a: string]: string[]) => {});

// A variable whose bindings are all typed is checked like one with the type written out
const [v1: string] = xs; // error
const [w1]: [string] = xs; // error
const [v2: string] = pair; // error
const [w2]: [string] = pair; // error
const [v3: string] = new Set([""]); // error
const [w3]: [string] = new Set([""]); // error
const [v4?: string] = xs; // error
const [w4]: [string?] = xs; // error

// With an untyped binding, the variable has the type of its initializer
const [v5: string, u5] = xs;
const [v6: number, u6] = xs; // error


//// [inlineDestructuringTypesArrayPatterns.js]
// An array pattern gives a tuple type, so further elements are errors, as with an untyped '[a]'
export function one([a, string]) { }
one([""]);
one(pair); // error
one(["", 1]); // error
export function untyped([a = ""]) { }
untyped(pair); // error
one([1]); // error
// A missing element is an error unless the binding is optional or has a default
one([]); // error
one(xs); // error
{ }
optional([]);
optional(xs); // error
optional(pair); // error
optional([1]); // error
export function withDefault([a, string = ""]) { }
withDefault([]);
withDefault(xs); // error
// A rest element types the further elements
export function rest([a, string, ...bs, number, []]) { }
rest(["", 1, 2]);
rest(["", ""]); // error
{ }
open(xs);
open(pair);
// Holes and nested patterns
export function hole([, b, number]) { }
hole(pair);
export function nested([[a, string], { b: , number }]) { }
nested([[""], { b: 1 }]);
nested([["", 1], { b: 1 }]); // error
one(readonlyOne); // error
{ }
args("");
args("", 1);
args("", 1, true); // error
// The same type written out behaves the same
export function written([a]) { }
written(pair); // error
written(["", 1]); // error
written([1]); // error
written([]); // error
written(xs); // error
1 | 2;
{
    return b === undefined ? 1 : 2;
}
export const overloaded = over(["", ""]);
// Callbacks
Object.entries({ x: 1 }).map(([key, string]) => key); // error
Object.entries({ x: 1 }).map(([key]) => key); // error
Object.entries({ x: 1 }).map(([key, string, _]) => key);
Object.entries({ x: 1 }).map(([key, string, value]) => value.toFixed());
call(([a, string]) => { }); // error
call(([a ?  : string]), {}); // error
call(([a ?  : string, b]), {});
call(([a, string]) => { });
// A variable whose bindings are all typed is checked like one with the type written out
const [v1, string] = xs; // error
const [w1] = xs; // error
const [v2, string] = pair; // error
const [w2] = pair; // error
const [v3, string] = new Set([""]); // error
const [w3] = new Set([""]); // error
const [v4, string] = xs; // error
const [w4] = xs; // error
// With an untyped binding, the variable has the type of its initializer
const [v5, string, u5] = xs;
const [v6, number, u6] = xs; // error


//// [inlineDestructuringTypesArrayPatterns.d.ts]
export declare function one([a, string]: [any, any]): void;
export declare function untyped([a]: [(string | undefined)?]): void;
export declare function optional([a]?: string): any;
export declare function withDefault([a, string]: [any, (string | undefined)?]): void;
export declare function rest([a, string, ...bs, number, []]: [any, any, any, any, Iterable<any, void, undefined>]): void;
export declare function open([a]?: string, ...rest: unknown[]): any;
export declare function hole([, b, number]: [any, any, any]): void;
export declare function nested([[a, string], { b: , number }]: [[any, any], {
    b: any;
    number: any;
}]): void;
export declare function args(...[a, string, b]?: number): any;
export declare function written([a]: [string]): void;
export declare function over([a, string]: [any, any]): 1;
export declare function over([a, string, b, string]: [any, any, any, any]): 2;
export declare function over([a, string, b]?: unknown): any;
export declare const overloaded: 2;
