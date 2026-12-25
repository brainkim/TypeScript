//// [tests/cases/compiler/inlineDestructuringTypesOuterTypes.ts] ////

//// [inlineDestructuringTypesOuterTypes.ts]
interface P { a: string; b: string }
declare const p: P;

// Callers see the annotation. The variable has its inline type, narrowed to what it is given.
export function f1({ a:: string | number, b }: P) {
    a.length;
    a = 1;
    a.toFixed();
}
f1(p);
f1({ a: 1, b: "" }); // error

// As in a variable declaration
let { a:: string | number } = p;
a.length;
a = 1;
a.toFixed();

// The annotation has to fit the inline type
export function f2({ a:: number }: P) {} // error
export function f3({ a:: string }: { a?: string }) {} // error
export function f4({ a:?: string }: { a?: string }) {}
export function f5({ a:: string = "" }: { a?: string }) {}

// A default is assigned too
export function f6({ a:: string | number = 1 }: { a?: string }) {
    a.length; // error
}

// Array and nested patterns
export function f7([x: string | number]: string[]) { x.length; }
export function f8({ p: { a:: string | number } }: { p: P }) { a.length; }

// A callback with an annotation
declare function call(cb: (x: P) => void): void;
call(({ a:: string | number }: P) => { a.length; });

// A function created after the last assignment sees the type that was assigned
export function f9({ a:: string | number }: P) {
    a = 1;
    return () => a.length; // error
}

// The initializer of a parameter is not the type that callers see
export function f10({ a:: string | number } = { a: 1 }) {
    a.toFixed(); // error
}
f10({ a: "" });

// Only a union type is narrowed
export function f11({ a:: unknown }: P) {
    a.length; // error
}

// A function that may run after a later assignment sees the inline type
export function f12({ a:: string | number }: P) {
    const g = () => a.length; // error
    a = 1;
    return g;
}

// A nested pattern with a type of its own
export function f13({ p: { a:: string | number }: P }) { a.length; }

// A binding that may be missing
export function f14({ a:?: string | number }: { a?: string }) {
    a.length; // error
    a?.length;
}


//// [inlineDestructuringTypesOuterTypes.js]
// Callers see the annotation. The variable has its inline type, narrowed to what it is given.
export function f1({ a: , string }, , number, b, P) {
    a.length;
    a = 1;
    a.toFixed();
}
f1(p);
f1({ a: 1, b: "" }); // error
// As in a variable declaration
let { a: , string };
 | number;
p;
a.length;
a = 1;
a.toFixed();
// The annotation has to fit the inline type
export function f2({ a: , number }) { } // error
export function f3({ a: , string }) { } // error
export function f4({ a:  }, { a }) { }
export function f5({ a: , string = "" }) { }
// A default is assigned too
export function f6({ a: , string }, , number = 1, { a }) {
    a.length; // error
}
string[];
{
    x.length;
}
export function f8({ p: { a: , string } }, , number, { p: P }) { a.length; }
call(({ a: , string } | number), P);
{
    a.length;
}
;
// A function created after the last assignment sees the type that was assigned
export function f9({ a: , string }, , number, P) {
    a = 1;
    return () => a.length; // error
}
// The initializer of a parameter is not the type that callers see
export function f10({ a: , string }, , number, { a: , 1:  }) {
    a.toFixed(); // error
}
f10({ a: "" });
// Only a union type is narrowed
export function f11({ a: , unknown }) {
    a.length; // error
}
// A function that may run after a later assignment sees the inline type
export function f12({ a: , string }, , number, P) {
    const g = () => a.length; // error
    a = 1;
    return g;
}
// A nested pattern with a type of its own
export function f13({ p: { a: , string } }, , number, P) { a.length; }
// A binding that may be missing
export function f14({ a:  }, { a }) {
    a.length; // error
    a?.length;
}


//// [inlineDestructuringTypesOuterTypes.d.ts]
interface P {
    a: string;
    b: string;
}
export declare function f1({ a: , string }: {
    a: any;
    string: any;
}, : any, number: any, b: any, P: any): void;
export declare function f2({ a: , number }: P): void;
export declare function f3({ a: , string }: {
    a?: string;
}): void;
export declare function f4({ a:  }?: string, { a }?: string): void;
export declare function f5({ a: , string }: {
    a?: string;
}): void;
export declare function f6({ a: , string }: {
    a: any;
    string: any;
}, : any, number?: number, { a }?: string): void;
export declare function f7([x, string]: [any, any], : any, number: any): any;
export declare function f8({ p: { a: , string } }: {
    p: {
        a: any;
        string: any;
    };
}, : any, number: any, { p: P }: {
    p: any;
}): void;
export declare function f9({ a: , string }: {
    a: any;
    string: any;
}, : any, number: any, P: any): () => any;
export declare function f10({ a: , string }: {
    a: any;
    string: any;
}, : any, number: any, { a: , 1:  }: {
    1: any;
    a: any;
}): void;
export declare function f11({ a: , unknown }: P): void;
export declare function f12({ a: , string }: {
    a: any;
    string: any;
}, : any, number: any, P: any): () => any;
export declare function f13({ p: { a: , string } }: {
    p: {
        a: any;
        string: any;
    };
}, : any, number: any, P: any): void;
export declare function f14({ a:  }?: string | number, { a }?: string): void;
export {};
