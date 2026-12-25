// @target: esnext
// @strict: true
// @declaration: true

// Inline type annotations are only allowed in a function or constructor implementation
type F1 = ({ a:: string }) => void;
type F2 = new ({ a: b: string }) => object;
let g: ({ ...rest: { a: string } }) => void;
interface I {
    m({ a:: string }): void;
    ({ a:: string }): void;
    new ({ a:: string }): I;
}
declare function d({ a:: string }): void;
declare class D {
    constructor({ a:: string });
    m([x: number]): void;
}
abstract class A {
    abstract m({ a:: string }): void;
}
export const h: { (o: { a: string }): void } = ({ a:: string }) => {};

export const k2 = (cb: ({ a:: string }) => void) => {};
declare function d2({ a:: string }): void;
declare function d2({ a:: number }): void;

// ...but are allowed in implementations and their overloads
export function o({ a:: string }): string;
export function o({ a:: number }): number;
export function o({ a:: string | number }) { return a; }
o({ a: "" });
o({ a: 1 });
export class O {
    constructor({ a:: string });
    constructor({ a:: number });
    constructor({ a:: string | number }) {}
    m([x: string]): string;
    m([x: number]): number;
    m([x: string | number]) { return x; }
}
export const k = ({ a:: string }, cb: (o: { a: string }) => void) => cb({ a });
export class E {
    constructor({ a:: string }) {}
    m([x: number]) { return x; }
    get p() { return { a: 1 }; }
    set p({ a:: number }) {}
}
