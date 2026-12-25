// @target: esnext
// @strict: true
// @declaration: true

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
