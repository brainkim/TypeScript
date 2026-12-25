//// [tests/cases/compiler/inlineDestructuringTypesDefaultUnions.ts] ////

//// [inlineDestructuringTypesDefaultUnions.ts]
// Only an optional element before a required one gains `undefined`, as another member of a union
export function f1({ mode:: "fast" | "safe" = "safe" }) { return mode; }
export function f2({ cb:: (() => void) | null = null }) { return cb; }
export function f3([a: string | number = 0, b: number]) { return [a, b]; }
export function f4([a?: string | number, b: number]) { return [a, b]; }
export function f5({ a: { b }: { b: string } | { b: number } = { b: "" } }) { return b; }

// Other types
export function f6({ cb:: () => void = () => {} }) { return cb; }
export function f7({ k:: keyof { a: 1 } = "a" }) { return k; }
export function f8({ p:: ("a" | "b") = "a" }) { return p; }


//// [inlineDestructuringTypesDefaultUnions.js]
// Only an optional element before a required one gains `undefined`, as another member of a union
export function f1({ mode = "safe" }) { return mode; }
export function f2({ cb = null }) { return cb; }
export function f3([a = 0, b]) { return [a, b]; }
export function f4([a, b]) { return [a, b]; }
export function f5({ a: { b } = { b: "" } }) { return b; }
// Other types
export function f6({ cb = () => { } }) { return cb; }
export function f7({ k = "a" }) { return k; }
export function f8({ p = "a" }) { return p; }


//// [inlineDestructuringTypesDefaultUnions.d.ts]
export declare function f1({ mode }: {
    mode?: string | undefined;
}): string;
export declare function f2({ cb }: {
    cb?: null | undefined;
}): null;
export declare function f3([a, b]: [number | undefined, any]): any[];
export declare function f4([a, b]: [any, any]): any[];
export declare function f5({ a: { b } }: {
    a?: {
        b: string;
    } | undefined;
}): string;
export declare function f6({ cb }: {
    cb?: (() => void) | undefined;
}): () => void;
export declare function f7({ k }: {
    k?: string | undefined;
}): string;
export declare function f8({ p }: {
    p?: string | undefined;
}): string;
