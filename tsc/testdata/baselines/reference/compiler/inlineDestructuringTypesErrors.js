//// [tests/cases/compiler/inlineDestructuringTypesErrors.ts] ////

//// [inlineDestructuringTypesErrors.ts]
declare const obj: { a: string };
declare const xs: { a: string }[];
declare const arr: [string];
interface T { a: string }

let a: string;

// IDA1: an annotated pattern is an assignment target
({ a:: string } = obj);
({ a: a: string } = obj);
({ a:?: string } = obj);
[a: string] = arr;

// An array element has no rename slot
function f6([a:: string]) {}

// Unannotated elements of an annotated parameter pattern are implicitly 'any'
function f8({ a:: string, b, c: { d }, e: [f], ...rest }) {}
function f9([a: string, b, ...c]) {}
function f10({ a:: string, k: { b, ...r } }, [x: number, [y, ...z]]) {}

// Unannotated elements of an annotated variable declaration pattern are 'any'
const { a: a3: string, b } = { a: "", b: 1 };


//// [inlineDestructuringTypesErrors.js]
"use strict";
let a;
// IDA1: an annotated pattern is an assignment target
({ a: , string } = obj);
({ a: a, string } = obj);
({ a:  ?  : string } = obj);
[a, string] = arr;
// An array element has no rename slot
function f6([a, string]) { }
// Unannotated elements of an annotated parameter pattern are implicitly 'any'
function f8({ a: , string, b, c: { d }, e: [f], ...rest }) { }
function f9([a, string, b, ...c]) { }
function f10({ a: , string, k: { b, ...r } }, [x, number, [y, ...z]]) { }
// Unannotated elements of an annotated variable declaration pattern are 'any'
const { a: a3, string, b } = { a: "", b: 1 };
