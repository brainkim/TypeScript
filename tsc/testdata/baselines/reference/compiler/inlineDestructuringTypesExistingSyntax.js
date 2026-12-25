//// [tests/cases/compiler/inlineDestructuringTypesExistingSyntax.ts] ////

//// [inlineDestructuringTypesExistingSyntax.ts]
// Code that reaches the parts of the parser that inline types change, and that parses as it did before them

declare const cond: boolean;
declare const a: number, b: number, c: number, d: number;

// Arrow function speculation tries a binding pattern after `([` and `({`
const e1 = cond ? ({ a: b }) : c;
const e2 = cond ? ([a]) : c;
const e3 = cond ? ({ a }) : (x: number) => x;
const e4 = cond ? ({ a: { b: c } }) : d;
const e5 = ([a, b]);
const e6 = ({ a: b, c });

// Object literals skip an inline type only where a property value cannot end
const o1 = { a: cond ? b : c };
const o2 = { a: cond ? b : c, d };
const o3 = { a: b ? c : d ? a : b };
const o4 = cond ? { a: b } : { a: c };

// Labelled statements in blocks are not binding patterns
l1: { l2: { break l1; } }

// A parenthesized tuple type that is not followed by `=>` is still a type
let t1: ([x: number]) | null = null;
let t2: ([x: number])[] = [];
let t3: ({ a: [x: number] }) = { a: [1] };
type T4 = ([x: number, y?: string]);
type T5 = (p: [x: number]) => void;


//// [inlineDestructuringTypesExistingSyntax.js]
"use strict";
// Code that reaches the parts of the parser that inline types change, and that parses as it did before them
// Arrow function speculation tries a binding pattern after `([` and `({`
const e1 = cond ? ({ a: b }) : c;
const e2 = cond ? ([a]) : c;
const e3 = cond ? ({ a }) : (x) => x;
const e4 = cond ? ({ a: { b: c } }) : d;
const e5 = ([a, b]);
const e6 = ({ a: b, c });
// Object literals skip an inline type only where a property value cannot end
const o1 = { a: cond ? b : c };
const o2 = { a: cond ? b : c, d };
const o3 = { a: b ? c : d ? a : b };
const o4 = cond ? { a: b } : { a: c };
// Labelled statements in blocks are not binding patterns
l1: {
    l2: {
        break l1;
    }
}
// A parenthesized tuple type that is not followed by `=>` is still a type
let t1 = null;
let t2 = [];
let t3 = { a: [1] };
