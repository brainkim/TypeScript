//// [tests/cases/compiler/inlineDestructuringTypes3.ts] ////

//// [types.ts]
export interface Opts { x: number }
export interface Other { y: string }
export type Id = string;

//// [main.ts]
// Imports that are only used in inline types are used, and are elided from the output
import { Opts, Id } from "./types";
import type { Other } from "./types";

export function f({ o:: Opts, p:: import("./types").Other, q: r: Other }, [id: Id]) {
    return [o.x, p.y, r.y, id] as const;
}

// Type parameters
export function g<T, K extends keyof T>({ obj:: T, keys:: K[] }, [first: K, ...others: K[]]) {
    return [obj[first], keys, others] as const;
}

const picked = g({ obj: { a: 1, b: "" }, keys: ["a"] }, ["b"]);
export const n: string | number = picked[0];

// Types that declare their own names
export function h({
    fn:: <U>(value: U) => U,
    lit:: { readonly [key: string]: number },
    cond:: Opts extends infer V ? V : never,
    q:: typeof picked,
}) {
    return [fn(1), lit.x, cond.x, q] as const;
}

// Contextually typed callbacks and overload resolution
declare function each<T>(items: T[], cb: (item: T) => void): void;
each([{ a: 1 }], ({ a:: number }) => a.toFixed());
each([{ a: 1 }], ({ a:: string }) => a);
each([[1, ""] as [number, string]], ([x: number, y: string]) => x.toFixed() + y);

// Class members and parameter properties
export class C {
    constructor(readonly opts: Opts, { a:: Id }) {
        this.a = a;
    }
    a: Id;
    static s({ a: { b:: Id } }, ...[c: number, d?: Id]) { return [b, c, d] as const; }
}

// Unused bindings in annotated patterns are still reported
export function unused({ a:: string, b: c: number }, [d: boolean]) {}

// The type of an element may refer to the declaration it is part of
export function selfRef1({ a:: typeof b, b:: number }) {
    return a + b;
}
export function selfRef2({ next:?: Parameters<typeof selfRef2>[0], v:: string }): string {
    return v + (next?.v ?? "");
}


//// [types.js]
export {};
//// [main.js]
export function f({ o, p, q: r }, [id]) {
    return [o.x, p.y, r.y, id];
}
// Type parameters
export function g({ obj, keys }, [first, ...others]) {
    return [obj[first], keys, others];
}
const picked = g({ obj: { a: 1, b: "" }, keys: ["a"] }, ["b"]);
export const n = picked[0];
// Types that declare their own names
export function h({ fn, lit, cond, q, }) {
    return [fn(1), lit.x, cond.x, q];
}
each([{ a: 1 }], ({ a }) => a.toFixed());
each([{ a: 1 }], ({ a }) => a);
each([[1, ""]], ([x, y]) => x.toFixed() + y);
// Class members and parameter properties
export class C {
    opts;
    constructor(opts, { a }) {
        this.opts = opts;
        this.a = a;
    }
    a;
    static s({ a: { b } }, ...[c, d]) { return [b, c, d]; }
}
// Unused bindings in annotated patterns are still reported
export function unused({ a, b: c }, [d]) { }
// The type of an element may refer to the declaration it is part of
export function selfRef1({ a, b }) {
    return a + b;
}
export function selfRef2({ next, v }) {
    return v + (next?.v ?? "");
}


//// [types.d.ts]
export interface Opts {
    x: number;
}
export interface Other {
    y: string;
}
export type Id = string;
//// [main.d.ts]
import { Opts, Id } from "./types";
import type { Other } from "./types";
export declare function f({ o, p, q: r }: {
    o: Opts;
    p: import("./types").Other;
    q: Other;
}, [id]: [string]): readonly [number, string, string, string];
export declare function g<T, K extends keyof T>({ obj, keys }: {
    obj: T;
    keys: K[];
}, [first, ...others]: [K, ...K[]]): readonly [T[K], K[], K[]];
declare const picked: readonly [string | number, ("a" | "b")[], ("a" | "b")[]];
export declare const n: string | number;
export declare function h({ fn, lit, cond, q, }: {
    fn: <U>(value: U) => U;
    lit: {
        readonly [key: string]: number;
    };
    cond: Opts extends infer V ? V : never;
    q: typeof picked;
}): readonly [1, number, number, readonly [string | number, ("a" | "b")[], ("a" | "b")[]]];
export declare class C {
    readonly opts: Opts;
    constructor(opts: Opts, { a }: {
        a: Id;
    });
    a: Id;
    static s({ a: { b } }: {
        a: {
            b: Id;
        };
    }, ...[c, d]: [number, (string | undefined)?]): readonly [string, number, string | undefined];
}
export declare function unused({ a, b: c }: {
    a: string;
    b: number;
}, [d]: [boolean]): void;
export declare function selfRef1({ a, b }: {
    a: typeof b;
    b: number;
}): number;
export declare function selfRef2({ next, v }: {
    next?: Parameters<typeof selfRef2>[0] | undefined;
    v: string;
}): string;
export {};
