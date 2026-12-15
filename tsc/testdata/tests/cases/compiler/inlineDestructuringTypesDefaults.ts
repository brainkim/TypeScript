// @target: esnext
// @strict: true
// @declaration: true
// @exactOptionalPropertyTypes: true,false

// A binding with a default accepts `undefined`, which triggers the default, whether or not it has an inline type.
export function plain({ a = 1 }) { return a; }
export function inline({ a:: number = 1, b:: string }) { return a; }
export function partial({ a = 1, b:: string }) { return a; }
export function renamed({ a: x: number = 1 }) { return x; }
export function nested({ a: { b:: string = "" } = {} }) { return b; }

plain({ a: undefined });
inline({ a: undefined, b: "" });
partial({ a: undefined, b: "" });
renamed({ a: undefined });
nested({ a: { b: undefined } });
nested({ a: undefined });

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
export function trailing([x: string, y: number = 1]) { return [x, y] as const; }
tuple([undefined, ""]);
trailing(["", undefined]);
