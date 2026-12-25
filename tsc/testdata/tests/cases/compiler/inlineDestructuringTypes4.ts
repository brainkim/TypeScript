// @target: esnext
// @strict: true
// @declaration: true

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
