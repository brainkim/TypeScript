//// [tests/cases/compiler/inlineDestructuringTypesUncheckedIndexedAccess.ts] ////

//// [inlineDestructuringTypesUncheckedIndexedAccess.ts]
declare const xs: string[];
declare const record: Record<string, string>;
declare const pair: [string, string];

// Errors with noUncheckedIndexedAccess, like 'const a: string = xs[0]'
const [a1: string, u1] = xs;
const { a2:: string, u2 } = record;
function f1([a: string]: string[]) {}
function f2({ a:: string }: Record<string, string>) {}

// An optional binding, a default, a rest element or 'undefined' accepts what may be missing
const [b1?: string, u3] = xs;
const { b2:?: string } = record;
const [b3: string = "", u4] = xs;
const [...b4: string[]] = xs;
const [b5: string | undefined, u5] = xs;
function f3([a?: string]: string[]) {}

// The elements of a tuple are not missing
const [c1: string, c2: string] = pair;
function f4([a: string, b: string]) {}
f4(pair);


//// [inlineDestructuringTypesUncheckedIndexedAccess.js]
"use strict";
// Errors with noUncheckedIndexedAccess, like 'const a: string = xs[0]'
const [a1, string, u1] = xs;
const { a2: , string, u2 } = record;
function f1([a, string]) { }
function f2({ a: , string }) { }
// An optional binding, a default, a rest element or 'undefined' accepts what may be missing
const [b1, string, u3] = xs;
const { b2: , string } = record;
const [b3, string = "", u4] = xs;
const [...b4, string, []] = xs;
const [b5, string];
 | undefined, u5;
xs;
string[];
{ }
// The elements of a tuple are not missing
const [c1, string, c2, string] = pair;
function f4([a, string, b, string]) { }
f4(pair);
