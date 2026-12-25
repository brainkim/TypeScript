// @target: esnext
// @strict: true
// @declaration: true
// @exactOptionalPropertyTypes: true,false

// A binding with a default declares an optional property, as with the type written outside of the pattern. With
// exactOptionalPropertyTypes, `undefined` cannot be passed for it explicitly.
export function inline({ a:: number = 1, b:: string }) { return a; }
export function written({ a = 1, b }: { a?: number; b: string }) { return a; }
export function renamed({ a: x: number = 1 }) { return x; }
export function renamedWritten({ a: x = 1 }: { a?: number }) { return x; }
export function nested({ a: { b:: string = "" } = {} }) { return b; }
export function nestedWritten({ a: { b = "" } = {} }: { a?: { b?: string } }) { return b; }
export function partial({ a = 1, b:: string }) { return a; }

inline({ a: undefined, b: "" });
written({ a: undefined, b: "" });
renamed({ a: undefined });
renamedWritten({ a: undefined });
nested({ a: { b: undefined } });
nestedWritten({ a: { b: undefined } });
nested({ a: undefined });
nestedWritten({ a: undefined });
partial({ a: undefined, b: "" });

// The binding itself never includes `undefined`.
export const n: number = inline({ b: "" });

// An optional element without a default is like an optional property: with exactOptionalPropertyTypes,
// `undefined` cannot be passed explicitly.
export function optional({ a:?: number }) { return a; }
optional({});
optional({ a: undefined });

// An explicit annotation on the whole pattern decides the type of the parameter.
export function annotated({ a:: number = 1 }: { a?: number }) { return a; }
annotated({ a: undefined });

// Array elements
export function tuple([x: number = 1, y: string]) { return [x, y] as const; }
export function tupleWritten([x = 1, y]: [number | undefined, string]) { return [x, y] as const; }
export function trailing([x: string, y: number = 1]) { return [x, y] as const; }
export function trailingWritten([x, y = 1]: [string, number?]) { return [x, y] as const; }
tuple([undefined, ""]);
tupleWritten([undefined, ""]);
trailing(["", undefined]);
trailingWritten(["", undefined]);

// A default is assigned to the binding, so it is checked against the inline type of the binding
declare const u: string | undefined;
export const plain: string = u; // error
export function d1({ a:: string = u }) { return a; } // error
export function d2([a: string = u]) { return a; } // error
export function d3({ a:: string = u, b = 1 }) { return a; } // error
export function d4({ o: { a: x: string = u } }) { return x; } // error
export function d5({ a:: string | undefined = u }) { return a; }
export function d6({ a:: string = 1 }) { return a; } // error
export const { v1:: string = u } = {} as { v1?: string }; // error
export function d7({ p: { a }: { a: string } = {} }) { return a; } // error
declare const o: { a: string } | undefined;
export function d8({ p: { a }: { a: string } = o }) { return a; } // error
export function d9({ p: { a:: string } = o }) { return a; } // error
export function d10({ p: { a } = o }: { p?: { a: string } }) { return a; } // error
