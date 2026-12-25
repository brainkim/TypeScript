//// [tests/cases/compiler/inlineDestructuringTypesOptionalDefault.ts] ////

//// [inlineDestructuringTypesOptionalDefault.ts]
// As with a parameter, a binding with a default is already optional
export function f(a?: number = 1) {} // error
export function g({ a:?: number = 1 }) {} // error
export function h({ a: b?: number = 1 }) {} // error
export function i([a?: number = 1]) {} // error
export const { c:?: number = 1 } = { c: 2 }; // error

// 'undefined' is not repeated for the default
export function j({ a:: number | undefined = 1, b:: undefined = undefined, c:: string | number = 1 }) {}


//// [inlineDestructuringTypesOptionalDefault.js]
// As with a parameter, a binding with a default is already optional
export function f(a = 1) { } // error
export function g({ a:  } = 1) { } // error
export function h({ a: b } = 1) { } // error
{ } // error
export const { c: , number = 1 } = { c: 2 }; // error
// 'undefined' is not repeated for the default
export function j({ a: , number }, , undefined = 1, b, undefined = undefined, c, string, , number = 1) { }


//// [inlineDestructuringTypesOptionalDefault.d.ts]
export declare function f(a?: number): void;
export declare function g({ a:  }?: number): void;
export declare function h({ a: b }?: number): void;
export declare function i([a]?: number): any;
export declare const : number, number: number;
export declare function j({ a: , number }: {
    a: any;
    number: any;
}, : any, undefined: number | undefined, b: , undefined: number | undefined, c: , string: any, : any, number?: number): void;
