//// [tests/cases/compiler/inlineDestructuringTypesDefaults.ts] ////

//// [inlineDestructuringTypesDefaults.ts]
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


//// [inlineDestructuringTypesDefaults.js]
// A binding with a default declares an optional property, as with the type written outside of the pattern. With
// exactOptionalPropertyTypes, `undefined` cannot be passed for it explicitly.
export function inline({ a: , number = 1, b: , string }) { return a; }
export function written({ a = 1, b }) { return a; }
export function renamed({ a: x, number = 1 }) { return x; }
export function renamedWritten({ a: x = 1 }) { return x; }
export function nested({ a: { b: , string = "" } = {} }) { return b; }
export function nestedWritten({ a: { b = "" } = {} }) { return b; }
export function partial({ a = 1, b: , string }) { return a; }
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
export const n = inline({ b: "" });
// An optional element without a default is like an optional property: with exactOptionalPropertyTypes,
// `undefined` cannot be passed explicitly.
export function optional({ a:  }) { return a; }
optional({});
optional({ a: undefined });
// An explicit annotation on the whole pattern decides the type of the parameter.
export function annotated({ a: , number = 1 }) { return a; }
annotated({ a: undefined });
// Array elements
export function tuple([x, number = 1, y, string]) { return [x, y]; }
export function tupleWritten([x = 1, y]) { return [x, y]; }
export function trailing([x, string, y, number = 1]) { return [x, y]; }
export function trailingWritten([x, y = 1]) { return [x, y]; }
tuple([undefined, ""]);
tupleWritten([undefined, ""]);
trailing(["", undefined]);
trailingWritten(["", undefined]);


//// [inlineDestructuringTypesDefaults.d.ts]
export declare function inline({ a: , number, b: , string }: {
    a: any;
    b: any;
    number?: number | undefined;
    string: any;
}): any;
export declare function written({ a, b }: {
    a?: number;
    b: string;
}): number;
export declare function renamed({ a: x, number }: {
    a: any;
    number?: number | undefined;
}): any;
export declare function renamedWritten({ a: x }: {
    a?: number;
}): number;
export declare function nested({ a: { b: , string } }: {
    a?: {
        string?: string | undefined;
    } | undefined;
}): any;
export declare function nestedWritten({ a: { b } }: {
    a?: {
        b?: string;
    };
}): string;
export declare function partial({ a, b: , string }: {
    a?: number | undefined;
    b: any;
    string: any;
}): number;
export declare const n: number;
export declare function optional({ a:  }?: number): any;
export declare function annotated({ a: , number }: {
    a?: number;
}): any;
export declare function tuple([x, number, y, string]: [any, number | undefined, any, any]): readonly [any, any];
export declare function tupleWritten([x, y]: [number | undefined, string]): readonly [number, string];
export declare function trailing([x, string, y, number]: [any, any, any, (number | undefined)?]): readonly [any, any];
export declare function trailingWritten([x, y]: [string, number?]): readonly [string, number];
