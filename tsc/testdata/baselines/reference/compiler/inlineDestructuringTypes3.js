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
("./types").Other, q;
r: Other;
[id, Id];
{
    return [o.x, p.y, r.y, id];
}
// Type parameters
export function g({ obj: , T, keys: , K, []:  }, [first, K, ...others, K, []]) {
    return [obj[first], keys, others];
}
const picked = g({ obj: { a: 1, b: "" }, keys: ["a"] }, ["b"]);
export const n = picked[0];
 > (value);
U;
U,
    lit;
{
    readonly[key];
    string;
    number;
}
cond: : Opts;
infer;
V ? V : never,
    q;
typeof picked,
;
{
    return [fn(1), lit.x, cond.x, q];
}
each([{ a: 1 }], ({ a: , number }) => a.toFixed());
each([{ a: 1 }], ({ a: , string }) => a);
each([[1, ""]], ([x, number, y, string]) => x.toFixed() + y);
// Class members and parameter properties
export class C {
    opts;
    constructor(opts, { a: , Id }) {
        this.opts = opts;
        this.a = a;
    }
    a;
}
{
    return [b, c, d];
}
// Unused bindings in annotated patterns are still reported
export function unused({ a: , string, b: c, number }, [d, boolean]) { }
// The type of an element may refer to the declaration it is part of
export function selfRef1({ a: , typeof: b, b: , number }) {
    return a + b;
}
export function selfRef2({ next:  }, v, string) {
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
export declare function f({ o: , Opts, p: , import:  }: {
    Opts: any;
    import: any;
    o: any;
    p: any;
}): any;
export declare function g<T, K extends keyof T>({ obj: , T, keys: , K, []:  }: {
    K: any;
    T: any;
    keys: any;
    obj: any;
}, [first, K, ...others, K, []]: [any, any, any, any, Iterable<any, void, undefined>]): readonly [any, any, [any, any, Iterable<any, void, undefined>]];
export declare const n: string | number;
export declare function h({ fn: , }: {
    fn: any;
}, : any, U: any): any;
export declare class C {
    readonly opts: Opts;
    constructor(opts: Opts, { a: , Id }: {
        Id: any;
        a: any;
    });
    a: Id;
    static s({ a: { b: , Id } }: {
        a: {
            Id: any;
            b: any;
        };
    }, ...[c, number, d]?: Id): any;
}
export declare function unused({ a: , string, b: c, number }: {
    a: any;
    b: any;
    number: any;
    string: any;
}, [d, boolean]: [any, any]): void;
export declare function selfRef1({ a: , typeof: b, b: , number }: {
    a: any;
    b: any;
    number: any;
    typeof: any;
}): any;
export declare function selfRef2({ next:  }?: Parameters<typeof selfRef2>[0], v: , string: any): string;
