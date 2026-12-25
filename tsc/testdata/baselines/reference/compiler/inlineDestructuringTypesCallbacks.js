//// [tests/cases/compiler/inlineDestructuringTypesCallbacks.ts] ////

//// [inlineDestructuringTypesCallbacks.ts]
interface P { a: string; b: string }
declare function call(cb: (x: P) => void): void;

// A binding has its inline type, whether or not the other bindings have types
call(({ a:: string | number, b:: string }) => {
    a.length; // error
});
call(({ a:: string | number, b }) => {
    a.length; // error
    b.length;
});

// The pattern is the type of the parameter if every binding has a type. Otherwise the context is.
call(function f({ a:: string | number, b:: string }) {
    f({ a: 1, b: "" });
});
call(function f({ a:: string | number, b }) {
    f({ a: 1, b: "" }); // error
});

// The context has to fit the inline type
call(({ a:: number, b }) => {}); // error
call(({ a:: string, c:: number }) => {}); // error
call(({ a:: string, c:?: number }) => {});

// The context types a binding with no inline type, including whether it is optional
declare function callOptional(cb: (x: { a: string; b?: number }) => void): void;
callOptional(({ a:: string, b }) => {
    b.toFixed(); // error
});
callOptional(({ a:: string, b = 1 }) => {
    b.toFixed();
});
call(({ a:: string, ...rest }) => {
    rest.b.length;
    rest.a; // error
});
call(({ a:: string, z }) => {}); // error

// Nested patterns
declare function callNested(cb: (x: { p: P; q: number }) => void): void;
callNested(({ p: { a:: string | number, b }, q }) => {
    a.length; // error
    b.length;
    q.toFixed();
});

// Bindings with no inline type are still narrowed together
type Action = { kind: "a"; v: string; id: number } | { kind: "b"; v: number; id: number };
declare function callUnion(cb: (x: Action) => void): void;
callUnion(({ kind, v, id:: number }) => {
    if (kind === "a") {
        v.length;
    }
});
callUnion(({ kind, v:: string | number }) => {
    if (kind === "a") {
        v.length; // error
    }
});

// Inference
declare function map<T, U>(xs: T[], cb: (x: T) => U): U[];
declare function infer<T>(cb: (x: T) => void): T;
export const m1: number[] = map([{ a: "", b: 1 }], ({ a:: string, b }) => b);
export const m2: (string | number)[] = map([{ a: "", b: 1 }], ({ a:: string | number, b }) => a);
export const i1: { a: string } = infer(({ a:: string }) => {});

// Overloads
declare function on(cb: (x: { a: string; b: string }) => void): "string";
declare function on(cb: (x: { a: number; b: number }) => void): "number";
export const o1: "number" = on(({ a:: number, b:: number }) => {});
export const o2: "number" = on(({ a:: number, b }) => { b.toFixed(); }); // error


//// [inlineDestructuringTypesCallbacks.js]
// A binding has its inline type, whether or not the other bindings have types
call(({ a: , string } | number, b), string);
{
    a.length; // error
}
;
call(({ a: , string } | number, b));
{
    a.length; // error
    b.length;
}
;
// The pattern is the type of the parameter if every binding has a type. Otherwise the context is.
call(function f({ a: , string }, , number, b, string) {
    f({ a: 1, b: "" });
});
call(function f({ a: , string }, , number, b) {
    f({ a: 1, b: "" }); // error
});
// The context has to fit the inline type
call(({ a: , number, b }) => { }); // error
call(({ a: , string, c: , number }) => { }); // error
call(({ a: , string, c:  }) => { });
callOptional(({ a: , string, b }) => {
    b.toFixed(); // error
});
callOptional(({ a: , string, b = 1 }) => {
    b.toFixed();
});
call(({ a: , string, ...rest }) => {
    rest.b.length;
    rest.a; // error
});
call(({ a: , string, z }) => { }); // error
callNested(({ p: { a: , string } | number, b }, q));
{
    a.length; // error
    b.length;
    q.toFixed();
}
;
callUnion(({ kind, v, id: , number }) => {
    if (kind === "a") {
        v.length;
    }
});
callUnion(({ kind, v: , string } | number));
{
    if (kind === "a") {
        v.length; // error
    }
}
;
export const m1 = map([{ a: "", b: 1 }], ({ a: , string, b }) => b);
export const m2 = map([{ a: "", b: 1 }], ({ a: , string } | number, b));
a;
;
export const i1 = infer(({ a: , string }) => { });
export const o1 = on(({ a: , number, b: , number }) => { });
export const o2 = on(({ a: , number, b }) => { b.toFixed(); }); // error


//// [inlineDestructuringTypesCallbacks.d.ts]
export declare const m1: number[];
export declare const m2: (string | number)[];
export declare const i1: {
    a: string;
};
export declare const o1: "number";
export declare const o2: "number";
