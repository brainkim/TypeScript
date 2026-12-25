//// [tests/cases/compiler/inlineDestructuringTypesNarrowing.ts] ////

//// [inlineDestructuringTypesNarrowing.ts]
// A binding with an inline type keeps it when the value it is read from has a union type
type Action = { kind: "a"; payload: string } | { kind: "b"; payload: number };
function f({ kind, payload:: any }: Action) { payload.anything; }
function g({ kind, payload:: unknown }: Action) {
    if (kind === "a") {
        payload.toUpperCase();
    }
}
function h({ kind, payload:: string | number }: Action) {
    const p: typeof payload = payload;
    if (kind === "a") {
        return p;
    }
}

// A private member of an ambient class has no implicit 'any'
declare class C {
    private m({ a:: string, b }): void;
}


//// [inlineDestructuringTypesNarrowing.js]
"use strict";
function f({ kind, payload: , any }) { payload.anything; }
function g({ kind, payload: , unknown }) {
    if (kind === "a") {
        payload.toUpperCase();
    }
}
function h({ kind, payload: , string }, , number, Action) {
    const p = payload;
    if (kind === "a") {
        return p;
    }
}
