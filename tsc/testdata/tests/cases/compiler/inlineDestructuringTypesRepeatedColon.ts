// @target: esnext
// @strict: true
// @declaration: true

// `::` and `:?:` follow only a property name in an object binding pattern, as in `{ a:: T }` and `{ a:?: T }`.
// Anywhere else, the type annotation of a binding has a single colon.

// Array binding elements
export function a1([a:: string]) {}
export function a2([a:?: string]) {}
export function a3([a?:: string]) {}
export function a4([a:: string, b: number]) { return [a, b]; }
export function a5([...rest:: string[]]) {}
export function a6([...rest:?: string[]]) {}

// Object binding elements with a binding name or a pattern after the property name
export function o1({ a: b:: string }) {}
export function o2({ a: b:?: string }) {}
export function o3({ a: { b }:: { b: string } }) {}
export function o4({ ...rest:: object }) {}
export function o5({ ...rest:?: object }) {}

// A '?' before the first colon of an object binding element
export function q1({ a?:: string }) {}

// Parameters
export function p1(a:: string) {}
export function p2(a:?: string) {}
export function p3(a?:: string) {}
export function p4(...a:: string[]) {}
export const p5 = (a:: string) => a;

// Variables
export let v1:: string = "";
export let v2:?: string = "";
