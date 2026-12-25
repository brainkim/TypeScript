//// [tests/cases/compiler/inlineDestructuringTypesImplementations.ts] ////

//// [inlineDestructuringTypesImplementations.ts]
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


//// [inlineDestructuringTypesImplementations.js]
let g;
class A {
}
export const h = ({ a }) => { };
export const k2 = (cb) => { };
export function o({ a }) { return a; }
o({ a: "" });
o({ a: 1 });
export class O {
    constructor({ a }) { }
    m([x]) { return x; }
}
export const k = ({ a }, cb) => cb({ a });
export class E {
    constructor({ a }) { }
    m([x]) { return x; }
    get p() { return { a: 1 }; }
    set p({ a }) { }
}


//// [inlineDestructuringTypesImplementations.d.ts]
export declare const h: {
    (o: {
        a: string;
    }): void;
};
export declare const k2: (cb: ({ a }: {
    a: string;
}) => void) => void;
export declare function o({ a }: {
    a: string;
}): string;
export declare function o({ a }: {
    a: number;
}): number;
export declare class O {
    constructor({ a }: {
        a: string;
    });
    constructor({ a }: {
        a: number;
    });
    m([x]: [string]): string;
    m([x]: [number]): number;
}
export declare const k: ({ a }: {
    a: string;
}, cb: (o: {
    a: string;
}) => void) => void;
export declare class E {
    constructor({ a }: {
        a: string;
    });
    m([x]: [number]): number;
    get p(): {
        a: number;
    };
    set p({ a }: {
        a: number;
    });
}
