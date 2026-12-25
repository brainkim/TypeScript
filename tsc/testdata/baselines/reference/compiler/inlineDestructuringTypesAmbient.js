//// [tests/cases/compiler/inlineDestructuringTypesAmbient.ts] ////

//// [inlineDestructuringTypesAmbient.ts]
// An ambient variable is written with its types outside of its pattern, as it is in declaration files

export declare const { a1:: string, b1:: number }; // error
export declare const { a2, b2 }: { a2: string; b2: number };
export declare const [c1: string, d1: number]; // error
export declare const [c2, d2]: [string, number];
export declare const { e1:: string, e2 }; // error
declare namespace M {
    const { m1:: string }; // error
}
declare global {
    var { globalVariable:: string }; // error
}

// A function with no body binds nothing, so its patterns may not

type T1 = ({ a:: string }) => void; // error
type T2 = new ({ a:: string }) => object; // error
type T3 = abstract new ({ a:: string }) => object; // error
type T4 = { m({ a:: string }): void; set p({ a:: string }) }; // error
type T5<F extends ({ a:: string }) => void = ({ a:: string }) => void> = F; // error
type T6<F> = F extends ({ a:: string }) => infer R ? R : never; // error
type T7<K extends string> = { [X in K]: ({ a:: string }) => void }; // error
interface I1 {
    m({ a:: string }): void; // error
    ({ a:: string }): void; // error
    new ({ a:: string }): I1; // error
    p: ({ a:: string }) => void; // error
    set q({ a:: string }); // error
    n([a: string]): void; // error
}
abstract class C1 {
    abstract m({ a:: string }): void; // error
    abstract set p({ a:: string }); // error
    q?: ({ a:: string }) => void; // error
}
declare class C2 {
    constructor({ a:: string }); // error
    m([a: string]): void; // error
}
declare namespace N {
    function f({ a:: string }): void; // error
}
declare global {
    function globalFunction({ a:: string }): void; // error
}
function h1({ cb:: ({ a:: string }) => void }) {} // error
function h2(cb: ({ a:: string }) => void): ({ a:: string }) => void { return cb; } // error


//// [inlineDestructuringTypesAmbient.js]
// An ambient variable is written with its types outside of its pattern, as it is in declaration files
class C1 {
    q; // error
}
function h1({ cb }) { } // error
function h2(cb) { return cb; } // error
export {};


//// [inlineDestructuringTypesAmbient.d.ts]
export declare const { a1, b1 }: {
    a1: string;
    b1: number;
};
export declare const { a2, b2 }: {
    a2: string;
    b2: number;
};
export declare const [c1, d1]: [string, number];
export declare const [c2, d2]: [string, number];
export declare const { e1, e2 }: {
    e1: string;
    e2: any;
};
declare global {
    var { globalVariable }: {
        globalVariable: string;
    };
}
declare global {
    function globalFunction({ a }: {
        a: string;
    }): void;
}
