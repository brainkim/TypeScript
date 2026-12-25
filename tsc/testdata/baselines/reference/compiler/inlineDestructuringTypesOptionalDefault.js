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
export function g({ a = 1 }) { } // error
export function h({ a: b = 1 }) { } // error
export function i([a = 1]) { } // error
export const { c = 1 } = { c: 2 }; // error
// 'undefined' is not repeated for the default
export function j({ a = 1, b = undefined, c = 1 }) { }


//// [inlineDestructuringTypesOptionalDefault.d.ts]
export declare function f(a?: number): void;
export declare function g({ a }: {
    a?: number | undefined;
}): void;
export declare function h({ a: b }: {
    a?: number | undefined;
}): void;
export declare function i([a]: [(number | undefined)?]): void;
export declare const c: number;
export declare function j({ a, b, c }: {
    a?: number | undefined;
    b?: undefined;
    c?: string | number | undefined;
}): void;
