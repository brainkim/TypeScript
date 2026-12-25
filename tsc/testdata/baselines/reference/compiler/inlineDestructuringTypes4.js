//// [tests/cases/compiler/inlineDestructuringTypes4.ts] ////

//// [inlineDestructuringTypes4.ts]
interface T { a: string; b: number; c?: boolean }
declare const obj: T;
declare function load(): any;

// A pattern with inline types may also have a type annotation. The annotation is the type of the parameter, an
// inline type is the type of its own binding, and a binding with no inline type is typed by the annotation.
export function f1({ a:: string, b }: T) {
    return [a, b] as const;
}
export function f2({ a:: string | number, c:?: boolean }: T) {
    return [a, c] as const;
}
export function f3({ c:: boolean = true }: T, [x: number | string, y]: [number, boolean]) {
    return [c, x, y] as const;
}
f1(obj);
f1({ a: "", b: 1, c: true });

// A nested pattern may have a type of its own
export function f4({ k: { a:: string | undefined, b }: T }) {
    return [a, b] as const;
}
f4({ k: obj });

// In a variable declaration the initializer gives the bindings with no inline type their types
export const { a:: string | undefined, b } = obj;
export const { x:: "p" | "q", y, z = true } = { x: "p", y: 1 };
export const [t0: unknown, t1] = ["", 1];
export let { m:: number, n: { o:: string[] } } = load();
m = 1;
o = [a ?? x];

// In a function expression the context gives the bindings with no inline type their types
declare function call(cb: (o: { a: string; b: number }, t: [string, number]) => void): void;
call(({ a:: string, b }, [s: unknown, n]) => {
    const r: [string, number, unknown, number] = [a, b, s, n];
});

// A pattern that gives every binding a type declares the type of its parameter, which inference can use
declare function infer<U>(cb: (o: U) => void): U;
export const inferred = infer(({ a:: string, b: { c:: number } }) => {});

// With nothing else to go by, a binding with a default has the type of the default
export function f5({ a:: string, b = 1, c: [d = ""] = [] }) {
    return [a, b, d] as const;
}
f5({ a: "" });
f5({ a: "", b: 2, c: ["x"] });

// The initializer of a parameter gives the bindings with no inline type their types
export function f6({ a:: string, b } = { a: "", b: 1 }) {
    return [a, b] as const;
}


//// [inlineDestructuringTypes4.js]
// A pattern with inline types may also have a type annotation. The annotation is the type of the parameter, an
// inline type is the type of its own binding, and a binding with no inline type is typed by the annotation.
export function f1({ a, b }) {
    return [a, b];
}
export function f2({ a, c }) {
    return [a, c];
}
export function f3({ c = true }, [x, y]) {
    return [c, x, y];
}
f1(obj);
f1({ a: "", b: 1, c: true });
// A nested pattern may have a type of its own
export function f4({ k: { a, b } }) {
    return [a, b];
}
f4({ k: obj });
// In a variable declaration the initializer gives the bindings with no inline type their types
export const { a, b } = obj;
export const { x, y, z = true } = { x: "p", y: 1 };
export const [t0, t1] = ["", 1];
export let { m, n: { o } } = load();
m = 1;
o = [a ?? x];
call(({ a, b }, [s, n]) => {
    const r = [a, b, s, n];
});
export const inferred = infer(({ a, b: { c } }) => { });
// With nothing else to go by, a binding with a default has the type of the default
export function f5({ a, b = 1, c: [d = ""] = [] }) {
    return [a, b, d];
}
f5({ a: "" });
f5({ a: "", b: 2, c: ["x"] });
// The initializer of a parameter gives the bindings with no inline type their types
export function f6({ a, b } = { a: "", b: 1 }) {
    return [a, b];
}


//// [inlineDestructuringTypes4.d.ts]
interface T {
    a: string;
    b: number;
    c?: boolean;
}
export declare function f1({ a, b }: T): readonly [string, number];
export declare function f2({ a, c }: T): readonly [string, boolean | undefined];
export declare function f3({ c }: T, [x, y]: [number, boolean]): readonly [boolean, number, boolean];
export declare function f4({ k: { a, b } }: {
    k: T;
}): readonly [string, number];
export declare const a: string | undefined, b: number;
export declare const x: "p" | "q", y: number, z: boolean;
export declare const t0: unknown, t1: number;
export declare let { m, n: { o } }: {
    m: number;
    n: {
        o: string[];
    };
};
export declare const inferred: {
    a: string;
    b: {
        c: number;
    };
};
export declare function f5({ a, b, c: [d] }: {
    a: string;
    b?: number | undefined;
    c?: [(string | undefined)?] | undefined;
}): readonly [string, number, string];
export declare function f6({ a, b }?: {
    a: string;
    b: number;
}): readonly [string, number];
export {};
