//// [tests/cases/compiler/inlineDestructuringTypes2.ts] ////

//// [inlineDestructuringTypes2.ts]
// array elements
function f1([a: string, b: number]) {
    return [a, b] as const;
}

// optional array element
function f2([a: string, b?: number]) {
    return [a, b] as const;
}

// array rest
function f3([a: string, ...xs: number[]]) {
    return [a, xs] as const;
}

// object pattern inside an array
function f4([x: number, { a:: string }]) {
    return [x, a] as const;
}

// array pattern as the rename target
function f5({ k: [x: number, y: number] }) {
    return x + y;
}

// default before a required element
function f6([a: string = "x", b: number]) {
    return [a, b] as const;
}

// optional before a required element
function f7([a?: string, b: number]) {
    return [a, b] as const;
}

// trailing default
function f8([a: string, b: number = 1]) {
    return [a, b] as const;
}

// holes
function f9([, b: number]) {
    return b;
}

// nested array patterns and nested rest patterns
function f10([[a: string], ...[b: number, c: boolean]]) {
    return [a, b, c] as const;
}

// untyped rest
function f11([a: string, ...xs]) {
    return xs;
}

// optional function types
function f12([f?: () => void, g: (() => void) | null = null, h: number]) {
    return [f, g, h] as const;
}

function first([{ id:: number, label:?: string }, ...others: string[]]) {
    return [id, label, others] as const;
}

// rest parameter holding a pattern
const r1 = (...[a: string, b: number]) => a + b;
const r2 = (...{ length:: number }) => length;

f1(["", 1]);
f2([""]);
f3(["", 1, 2, 3]);
f4([1, { a: "" }]);
f5({ k: [1, 2] });
f6([undefined, 1]);
f7([undefined, 1]);
f8([""]);
f9([null, 1]);
f10([[""], 1, true]);
f11(["", 1, true]);
f12([undefined, undefined, 1]);
first([{ id: 1 }, "a", "b"]);
r1("", 1);
r2();

// Errors
f1([1, ""]);
f2(["", ""]);
f3(["", ""]);
f4([1, { a: 1 }]);
f6([1]);
first([{ label: "" }]);
r1(1, "");

// Variable declarations
declare const pair: [string | undefined, number];
declare const pt: [number, number];
const [a: string = "x", b: number] = pair;
const [x: number, y: number] = pt;
let [s: string, ...ns: number[]] = ["", 1, 2];

export { a, b, x, y, s, ns, f1, f2, f3, f4, f5, f6, f7, f8, f9, f10, f11, f12, first, r1, r2 };


//// [inlineDestructuringTypes2.js]
// array elements
function f1([a, b]) {
    return [a, b];
}
// optional array element
function f2([a, b]) {
    return [a, b];
}
// array rest
function f3([a, ...xs]) {
    return [a, xs];
}
// object pattern inside an array
function f4([x, { a }]) {
    return [x, a];
}
// array pattern as the rename target
function f5({ k: [x, y] }) {
    return x + y;
}
// default before a required element
function f6([a = "x", b]) {
    return [a, b];
}
// optional before a required element
function f7([a, b]) {
    return [a, b];
}
// trailing default
function f8([a, b = 1]) {
    return [a, b];
}
// holes
function f9([, b]) {
    return b;
}
// nested array patterns and nested rest patterns
function f10([[a], ...[b, c]]) {
    return [a, b, c];
}
// untyped rest
function f11([a, ...xs]) {
    return xs;
}
// optional function types
function f12([f, g = null, h]) {
    return [f, g, h];
}
function first([{ id, label }, ...others]) {
    return [id, label, others];
}
// rest parameter holding a pattern
const r1 = (...[a, b]) => a + b;
const r2 = (...{ length }) => length;
f1(["", 1]);
f2([""]);
f3(["", 1, 2, 3]);
f4([1, { a: "" }]);
f5({ k: [1, 2] });
f6([undefined, 1]);
f7([undefined, 1]);
f8([""]);
f9([null, 1]);
f10([[""], 1, true]);
f11(["", 1, true]);
f12([undefined, undefined, 1]);
first([{ id: 1 }, "a", "b"]);
r1("", 1);
r2();
// Errors
f1([1, ""]);
f2(["", ""]);
f3(["", ""]);
f4([1, { a: 1 }]);
f6([1]);
first([{ label: "" }]);
r1(1, "");
const [a = "x", b] = pair;
const [x, y] = pt;
let [s, ...ns] = ["", 1, 2];
export { a, b, x, y, s, ns, f1, f2, f3, f4, f5, f6, f7, f8, f9, f10, f11, f12, first, r1, r2 };


//// [inlineDestructuringTypes2.d.ts]
declare function f1([a, b]: [string, number]): readonly [string, number];
declare function f2([a, b]: [string, (number | undefined)?]): readonly [string, number | undefined];
declare function f3([a, ...xs]: [string, ...number[]]): readonly [string, number[]];
declare function f4([x, { a }]: [number, {
    a: string;
}]): readonly [number, string];
declare function f5({ k: [x, y] }: {
    k: [number, number];
}): number;
declare function f6([a, b]: [string | undefined, number]): readonly [string, number];
declare function f7([a, b]: [string | undefined, number]): readonly [string | undefined, number];
declare function f8([a, b]: [string, (number | undefined)?]): readonly [string, number];
declare function f9([, b]: [unknown, number]): number;
declare function f10([[a], ...[b, c]]: [[string], number, boolean]): readonly [string, number, boolean];
declare function f11([a, ...xs]: [string, ...any[]]): any[];
declare function f12([f, g, h]: [(() => void) | undefined, (() => void) | null | undefined, number]): readonly [(() => void) | undefined, (() => void) | null, number];
declare function first([{ id, label }, ...others]: [{
    id: number;
    label?: string | undefined;
}, ...string[]]): readonly [number, string | undefined, string[]];
declare const r1: (...[a, b]: [string, number]) => string;
declare const r2: (...{ length }: {
    length: number;
}) => number;
declare const a: string, b: number;
declare const [x, y]: [number, number];
declare let [s, ...ns]: [string, ...number[]];
export { a, b, x, y, s, ns, f1, f2, f3, f4, f5, f6, f7, f8, f9, f10, f11, f12, first, r1, r2 };
