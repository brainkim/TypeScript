//// [tests/cases/compiler/inlineDestructuringTypesRepeatedColon.ts] ////

//// [inlineDestructuringTypesRepeatedColon.ts]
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


//// [inlineDestructuringTypesRepeatedColon.js]
// `::` and `:?:` follow only a property name in an object binding pattern, as in `{ a:: T }` and `{ a:?: T }`.
// Anywhere else, the type annotation of a binding has a single colon.
// Array binding elements
export function a1([a]) { }
export function a2([a]) { }
export function a3([a]) { }
export function a4([a, b]) { return [a, b]; }
export function a5([...rest]) { }
export function a6([...rest]) { }
// Object binding elements with a binding name or a pattern after the property name
export function o1({ a: b }) { }
export function o2({ a: b }) { }
export function o3({ a: { b } }) { }
export function o4({ ...rest }) { }
export function o5({ ...rest }) { }
// A '?' before the first colon of an object binding element
export function q1({ a }) { }
// Parameters
export function p1(a) { }
export function p2(a) { }
export function p3(a) { }
export function p4(...a) { }
export const p5 = (a) => a;
// Variables
export let v1 = "";
export let v2 = "";


//// [inlineDestructuringTypesRepeatedColon.d.ts]
export declare function a1([a]: [string]): void;
export declare function a2([a]: [(string | undefined)?]): void;
export declare function a3([a]: [(string | undefined)?]): void;
export declare function a4([a, b]: [string, number]): (string | number)[];
export declare function a5([...rest]: string[]): void;
export declare function a6([...rest]: string[]): void;
export declare function o1({ a: b }: {
    a: string;
}): void;
export declare function o2({ a: b }: {
    a?: string | undefined;
}): void;
export declare function o3({ a: { b } }: {
    a: {
        b: string;
    };
}): void;
export declare function o4({ ...rest }: object): void;
export declare function o5({ ...rest }: object): void;
export declare function q1({ a }: {
    a?: string | undefined;
}): void;
export declare function p1(a: string): void;
export declare function p2(a?: string): void;
export declare function p3(a?: string): void;
export declare function p4(...a: string[]): void;
export declare const p5: (a: string) => string;
export declare let v1: string;
export declare let v2: string;
