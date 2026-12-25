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
void ; // error
({ a: , string }) => void  > ;
F; // error
infer;
R ? R : never; // error
class C1 {
    q;
    void; // error
}
function h1({ cb: , }) { }
({ a: , string }) => void ;
{ } // error
void { return: cb, }; // error
export {};


//// [inlineDestructuringTypesAmbient.d.ts]
export declare const { a1: , string, b1: , number }: {
    a1: any;
    b1: any;
    number: any;
    string: any;
};
export declare const { a2, b2 }: {
    a2: string;
    b2: number;
};
export declare const [c1, string, d1, number]: [any, any, any, any];
export declare const [c2, d2]: [string, number];
export declare const { e1: , string, e2 }: {
    e1: any;
    e2: any;
    string: any;
};
declare global {
    var { globalVariable: , string }: {
        globalVariable: any;
        string: any;
    };
}
declare global {
    function globalFunction({ a: , string }: {
        a: any;
        string: any;
    }): void;
}
