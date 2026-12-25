// @target: esnext
// @strict: true
// @declaration: true

// As with a parameter, a binding with a default is already optional
export function f(a?: number = 1) {} // error
export function g({ a:?: number = 1 }) {} // error
export function h({ a: b?: number = 1 }) {} // error
export function i([a?: number = 1]) {} // error
export const { c:?: number = 1 } = { c: 2 }; // error

// 'undefined' is not repeated for the default
export function j({ a:: number | undefined = 1, b:: undefined = undefined, c:: string | number = 1 }) {}
