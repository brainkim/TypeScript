//// [tests/cases/compiler/inlineDestructuringTypesErrors2.ts] ////

//// [inlineDestructuringTypesErrors2.ts]
declare const obj: { a: string };
declare const xs: { a: string }[];
declare const arr: [string];
interface T { a: string }

// IDA2: an annotated pattern is a catch binding
try {}
catch ({ message:: string }) {}

// IDA3: an annotated pattern is the head of a for-in or for-of
for (const { a:: string } of xs) {}
for (const [c: string] of [arr]) {}
for (const { a:: string } in obj) {}

// An inline type must be consistent with the type annotation of the whole pattern
const f1 = ({ a:: number }: T) => {};
function f2([a: number]: [string]) {}
const { a: a2: number }: T = obj;
function f3({ a:: string }: { a?: string }) {}

// An inline type must be consistent with the type of a nested pattern
function f4({ k: { a:: number }: T }) {}
function f5([[x: number]: [string]]) {}

// An inline type must be consistent with the initializer of a variable declaration
const { a: a3: number, b } = { a: "", b: 1 };
const [e0: string, e1: string] = ["", 1];

// An inline type must be consistent with the type that the context of a function gives its parameter
declare function call(cb: (o: { a: string; b: number }, t: [string, number]) => void): void;
call(({ a:: number, b }, [x: number, y]) => {});

// An inline type must be consistent with the initializer of a parameter
function f6({ a:: number, b } = { a: "", b: 1 }) {}

// A binding that nothing gives a type is implicitly 'any'
function f7({ a:: string, b = 1, c }, [d: string, e]) {}

// A rest element cannot be optional
function f8([...a?: string[]]) {}
function f9({ a:: string, ...rest?: { b: number } }) {}
try {} catch ({ a:: string } = obj) {}


//// [inlineDestructuringTypesErrors2.js]
"use strict";
// IDA2: an annotated pattern is a catch binding
try { }
catch ({ message: , string }) { }
// IDA3: an annotated pattern is the head of a for-in or for-of
for (const { a: , string } of xs) { }
for (const [c, string] of [arr]) { }
for (const { a: , string } in obj) { }
// An inline type must be consistent with the type annotation of the whole pattern
const f1 = ({ a: , number }) => { };
function f2([a, number]) { }
const { a: a2, number } = obj;
function f3({ a: , string }) { }
// An inline type must be consistent with the type of a nested pattern
function f4({ k: { a: , number }, T }) { }
function f5([[x, number], [string]]) { }
// An inline type must be consistent with the initializer of a variable declaration
const { a: a3, number, b } = { a: "", b: 1 };
const [e0, string, e1, string] = ["", 1];
call(({ a: , number, b }, [x, number, y]) => { });
// An inline type must be consistent with the initializer of a parameter
function f6({ a: , number, b } = { a: "", b: 1 }) { }
// A binding that nothing gives a type is implicitly 'any'
function f7({ a: , string, b = 1, c }, [d, string, e]) { }
{ }
function f9({ a: , string, ...rest }) { }
try { }
catch ({ a: , string } = obj) { }
