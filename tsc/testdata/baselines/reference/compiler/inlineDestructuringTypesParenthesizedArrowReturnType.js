//// [tests/cases/compiler/inlineDestructuringTypesParenthesizedArrowReturnType.ts] ////

//// [inlineDestructuringTypesParenthesizedArrowReturnType.ts]
// In `(): (` the parser must decide whether the `(` starts a function type, as in `(): (x: T) => U => ...`, or a
// parenthesized type, as in `(): (A | B) => ...`. It looks ahead for a parameter: a binding pattern that parses with
// no errors, followed by `) =>`. A pattern whose inline types are all in array patterns, as in `[x: number]`, is also
// a tuple type with named members, so it is taken to be one, as it was before inline types.

// A parenthesized tuple or type literal with named members is the return type of an arrow function
const f1 = (): ([x: number, y: number]) => [1, 2];
const f2 = (p: any): ({ a: [x: number, y?: string] }) => p;
const f3 = (): ([...rest: string[]]) => [];
const f4 = (): ([x: number]) => [1];
const f5 = (p: any): ({ a: { b: [x: number] } }) => p;

// The same without names was already taken to be a function type before inline types
const g1 = (): ([string, number]) => ["", 1];
const g2 = (): ({ a }) => ({ a: "" });

// So a function type cannot have such a pattern as a parameter
type F1 = ([x: number]) => void;


//// [inlineDestructuringTypesParenthesizedArrowReturnType.js]
"use strict";
// In `(): (` the parser must decide whether the `(` starts a function type, as in `(): (x: T) => U => ...`, or a
// parenthesized type, as in `(): (A | B) => ...`. It looks ahead for a parameter: a binding pattern that parses with
// no errors, followed by `) =>`. A pattern whose inline types are all in array patterns, as in `[x: number]`, is also
// a tuple type with named members, so it is taken to be one, as it was before inline types.
// A parenthesized tuple or type literal with named members is the return type of an arrow function
const f1 = () => [1, 2];
const f2 = (p) => p;
const f3 = () => [];
const f4 = () => [1];
const f5 = (p) => p;
// The same without names was already taken to be a function type before inline types
const g1 = () => ;
const g2 = () => ;
void ;


//// [inlineDestructuringTypesParenthesizedArrowReturnType.d.ts]
declare const f1: () => ([x: number, y: number]);
declare const f2: (p: any) => ({
    a: [x: number, y?: string];
});
declare const f3: () => ([...rest: string[]]);
declare const f4: () => ([x: number]);
declare const f5: (p: any) => ({
    a: {
        b: [x: number];
    };
});
declare const g1: () => ([string, number]: any) => ["", 1];
declare const g2: () => ({ a }: any) => ({
    a: "";
});
type F1 = ([x: number]);
