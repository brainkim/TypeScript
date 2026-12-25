//// [tests/cases/compiler/inlineDestructuringTypesWrittenOut.ts] ////

//// [inlineDestructuringTypesWrittenOut.ts]
// Each pair of functions is the same function, first with inline types and then with the types written outside of the
// pattern. Both have the same errors and the same types.

declare const u: string | undefined;
declare function v(): void;
declare let key: string;
declare let index: number;

// A default that may be undefined
function a1({ a:: string = u }) { return a; }
function a2({ a = u }: { a?: string }) { return a; }

function a3([a: string = u]) { return a; }
function a4([a = u]: [string?]) { return a; }

function a5({ o: { a:: string = u } }) { return a; }
function a6({ o: { a = u } }: { o: { a?: string } }) { return a; }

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
const { g1:: string = u, [key]: g2: string } = {} as { g1?: string, [key: string]: string | undefined }; // error
const { g3 = u, [key]: g4 }: { g3?: string, [key]: string } = {} as { g3?: string, [key: string]: string | undefined }; // error
export const { h1:: string = u } = {} as { h1?: string };
export const { h2 = u }: { h2?: string } = {};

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
export function l1({ a:: string = u, [key]: x: number }) { return { a, x }; }
export function l2({ a = u, [key]: x }: { a?: string; [key]: number }) { return { a, x }; }


//// [inlineDestructuringTypesWrittenOut.js]
// Each pair of functions is the same function, first with inline types and then with the types written outside of the
// pattern. Both have the same errors and the same types.
// A default that may be undefined
function a1({ a: , string = u }) { return a; }
function a2({ a = u }) { return a; }
function a3([a, string = u]) { return a; }
function a4([a = u]) { return a; }
function a5({ o: { a: , string = u } }) { return a; }
function a6({ o: { a = u } }) { return a; }
// A default of the wrong type
function b1({ a: , string = 1 }) { return a; } // error
function b2({ a = 1 }) { return a; } // error
// A void default
function c1({ a: , void:  = v() }) { return a; } // error
function c2({ a = v() }) { return a; } // error
function c3({ a: , string }, , , v) { }
();
{
    return a;
} // error
function c4({ a = v() }) { return a; } // error
// A default that refers to its own binding
function d1({ a: , }) { }
() => any = () => a;
{ } // error
function d2({ a = () => a }) { } // error
const { d3: , number = d3 } = {}; // error
const { d4 = d4 } = {}; // error
// A computed name that is not known
function e1({ [key]: x, number }) { return x; }
function e2({ [key]: x }) { return x; }
e1({ a: 1 });
e2({ a: 1 });
e1({ a: "" }); // error
e2({ a: "" }); // error
// A computed name that is not known, beside other properties
function f1({ [key]: x, number, id: , string }) { return x; }
function f2({ [key]: x, id }) { return x; }
f1({ id: "", a: 1 });
f2({ id: "", a: 1 });
f1({ id: "", a: true }); // error
f2({ id: "", a: true }); // error
function f3({ [index]: x, number, id: , string, 0: y, boolean }) { return x; }
function f4({ [index]: x, id, 0: y }) { return x; }
f3({ id: "", 0: true, 1: 1 });
f4({ id: "", 0: true, 1: 1 });
// Variables
const { g1: , string = u, [key]: g2, string } = {}; // error
const { g3 = u, [key]: g4 } = {}; // error
export const { h1: , string = u } = {};
export const { h2 = u } = {};
function i1({ kind: , "a":  }, , , v, string, , number, ...rest) { if (kind === "a")
    return v.length; return 0; }
function i2({ kind, v, ...rest }) { if (kind === "a")
    return v.length; return 0; }
// A binding that may be missing
function j1({ a:  }, b, { c: string }, , undefined) { return a.length + b.c.length; } // error
function j2({ a, b }) { return a.length + b.c.length; } // error
// Types that refer to the bindings beside them
function k1({ a: , string, b: , typeof: a }) { return b; }
function k2({ a, b }) { return b; }
function k3([a, string, b,], , a) { }
{
    return b;
} // error
function k4([a, b]) { return b; } // error
// Exported functions
export function l1({ a: , string = u, [key]: x, number }) { return { a, x }; }
export function l2({ a = u, [key]: x }) { return { a, x }; }


//// [inlineDestructuringTypesWrittenOut.d.ts]
declare let key: string;
export declare const : string | undefined, string: any;
export declare const h2: string | undefined;
export declare function l1({ a: , string, [key]: x, number }: {
    a: any;
    number: any;
    string?: string | undefined;
}): {
    a: any;
    x: any;
};
export declare function l2({ a, [key]: x }: {
    a?: string;
}): {
    a: string | undefined;
    x: string | number | undefined;
};
export {};
