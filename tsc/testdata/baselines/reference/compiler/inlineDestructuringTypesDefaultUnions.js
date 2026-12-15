//// [tests/cases/compiler/inlineDestructuringTypesDefaultUnions.ts] ////

//// [inlineDestructuringTypesDefaultUnions.ts]
// A union type with a default gains `undefined` as another member
export function f1({ mode:: "fast" | "safe" = "safe" }) { return mode; }
export function f2({ cb:: (() => void) | null = null }) { return cb; }
export function f3([a: string | number = 0, b: number]) { return [a, b]; }
export function f4([a?: string | number, b: number]) { return [a, b]; }
export function f5({ a: { b }: { b: string } | { b: number } = { b: "" } }) { return b; }

// Other types are written as before
export function f6({ cb:: () => void = () => {} }) { return cb; }
export function f7({ k:: keyof { a: 1 } = "a" }) { return k; }
export function f8({ p:: ("a" | "b") = "a" }) { return p; }


//// [inlineDestructuringTypesDefaultUnions.js]
// A union type with a default gains `undefined` as another member
export function f1({ mode = "safe" }) { return mode; }
export function f2({ cb = null }) { return cb; }
export function f3([a = 0, b]) { return [a, b]; }
export function f4([a, b]) { return [a, b]; }
export function f5({ a: { b } = { b: "" } }) { return b; }
// Other types are written as before
export function f6({ cb = () => { } }) { return cb; }
export function f7({ k = "a" }) { return k; }
export function f8({ p = "a" }) { return p; }


//// [inlineDestructuringTypesDefaultUnions.d.ts]
export declare function f1({ mode }: {
    mode?: "fast" | "safe" | undefined;
}): "fast" | "safe";
export declare function f2({ cb }: {
    cb?: (() => void) | null | undefined;
}): (() => void) | null;
export declare function f3([a, b]: [string | number | undefined, number]): (string | number)[];
export declare function f4([a, b]: [string | number | undefined, number]): (string | number | undefined)[];
export declare function f5({ a: { b } }: {
    a?: {
        b: string;
    } | {
        b: number;
    } | undefined;
}): string | number;
export declare function f6({ cb }: {
    cb?: (() => void) | undefined;
}): () => void;
export declare function f7({ k }: {
    k?: keyof {
        a: 1;
    } | undefined;
}): "a";
export declare function f8({ p }: {
    p?: ("a" | "b") | undefined;
}): "a" | "b";
