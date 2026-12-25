//// [tests/cases/compiler/inlineDestructuringTypesRecovery.ts] ////

//// [inlineDestructuringTypesRecovery.ts]
declare const arr: [string];
type T = string;

// The `?` of an optional binding with an elided name follows the first colon
function t1({ a?: string }) {}

// An extra colon
function t2({ ...rest:: T }) {}
function t3({ a: b:: T }) {}
function t4({ a::: T }) {}

// An array assignment pattern
let a: string;
[a: string] = arr;


//// [inlineDestructuringTypesRecovery.js]
"use strict";
// The `?` of an optional binding with an elided name follows the first colon
function t1({ a }) { }
// An extra colon
function t2({ ...rest: , T }) { }
function t3({ a: b, T }) { }
function t4({ a: , T }) { }
// An array assignment pattern
let a;
[a, string] = arr;
