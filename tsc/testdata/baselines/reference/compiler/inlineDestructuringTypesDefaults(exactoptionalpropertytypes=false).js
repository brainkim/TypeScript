//// [tests/cases/compiler/inlineDestructuringTypesDefaults.ts] ////

//// [inlineDestructuringTypesDefaults.ts]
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


//// [inlineDestructuringTypesDefaults.js]
// A binding with a default accepts `undefined`, which triggers the default, whether or not it has an inline type.
export function plain({ a = 1 }) { return a; }
export function inline({ a = 1, b }) { return a; }
export function partial({ a = 1, b }) { return a; }
export function renamed({ a: x = 1 }) { return x; }
export function nested({ a: { b = "" } = {} }) { return b; }
plain({ a: undefined });
inline({ a: undefined, b: "" });
partial({ a: undefined, b: "" });
renamed({ a: undefined });
nested({ a: { b: undefined } });
nested({ a: undefined });
// The binding itself never includes `undefined`.
export const n = inline({ b: "" });
// An optional element without a default is like an optional property: with exactOptionalPropertyTypes,
// `undefined` cannot be passed explicitly.
export function optional({ a }) { return a; }
optional({});
optional({ a: undefined });
// An explicit annotation on the whole pattern decides the type of the parameter.
export function annotated({ a = 1 }) { return a; }
annotated({ a: undefined });
// Array elements
export function tuple([x = 1, y]) { return [x, y]; }
export function trailing([x, y = 1]) { return [x, y]; }
tuple([undefined, ""]);
trailing(["", undefined]);


//// [inlineDestructuringTypesDefaults.d.ts]
export declare function plain({ a }: {
    a?: number | undefined;
}): number;
export declare function inline({ a, b }: {
    a?: number | undefined;
    b: string;
}): number;
export declare function partial({ a, b }: {
    a?: number | undefined;
    b: string;
}): number;
export declare function renamed({ a: x }: {
    a?: number | undefined;
}): number;
export declare function nested({ a: { b } }: {
    a?: {
        b?: string | undefined;
    } | undefined;
}): string;
export declare const n: number;
export declare function optional({ a }: {
    a?: number;
}): number | undefined;
export declare function annotated({ a }: {
    a?: number;
}): number;
export declare function tuple([x, y]: [number | undefined, string]): readonly [number, string];
export declare function trailing([x, y]: [string, (number | undefined)?]): readonly [string, number];
