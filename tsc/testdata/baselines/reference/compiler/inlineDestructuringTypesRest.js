//// [tests/cases/compiler/inlineDestructuringTypesRest.ts] ////

//// [inlineDestructuringTypesRest.ts]
// A rest element destructured by a pattern with inline types
export function r1([a: string, ...[b: number, c?: string]]) { return [a, b, c]; }
r1(["", 1]);
r1(["", 1, ""]);
r1(["", ""]);
export function r2([a: string, ...[b: number, ...cs: boolean[]]]) { return [a, b, cs]; }
r2(["", 1, true, false]);
export const [x1: string, ...[y1: number]] = ["", 1] as [string, number];

// A rest element with both a nested pattern and a type of its own
export function r3([...[x: string]: [string]]) { return x; }
export function r4([...[x: number]: string[]]) { return x; }

// A rest parameter destructured by a pattern with inline types
export function p1(...[a: string, b?: number]) { return [a, b]; }
p1("");
p1("", 1);
p1(1);
export const p2 = (...[a: string, ...bs: number[]]) => [a, bs];
p2("", 1, 2);
export function p3(...{ length:: number }) { return length; }
export function p4(...[a: string, b]) { return [a, b]; }

// The type of a rest element in an array pattern has to be an array type
export function t1([...xs: Iterable<string>]) { return xs; } // error
export function t2([...xs]: [...Iterable<string>]) { return xs; } // error
export function t3([a: string, ...xs: Set<string>]) { return [a, xs]; } // error
export function t4([...xs: readonly string[]]) { return xs; }
export function t5([a: string, ...xs: [number, boolean]]) { return [a, xs]; }
export function t6<T extends unknown[]>([...xs: T]) { return xs; }


//// [inlineDestructuringTypesRest.js]
// A rest element destructured by a pattern with inline types
export function r1([a, ...[b, c]]) { return [a, b, c]; }
r1(["", 1]);
r1(["", 1, ""]);
r1(["", ""]);
export function r2([a, ...[b, ...cs]]) { return [a, b, cs]; }
r2(["", 1, true, false]);
export const [x1, ...[y1]] = ["", 1];
// A rest element with both a nested pattern and a type of its own
export function r3([...[x]]) { return x; }
export function r4([...[x]]) { return x; }
// A rest parameter destructured by a pattern with inline types
export function p1(...[a, b]) { return [a, b]; }
p1("");
p1("", 1);
p1(1);
export const p2 = (...[a, ...bs]) => [a, bs];
p2("", 1, 2);
export function p3(...{ length }) { return length; }
export function p4(...[a, b]) { return [a, b]; }
// The type of a rest element in an array pattern has to be an array type
export function t1([...xs]) { return xs; } // error
export function t2([...xs]) { return xs; } // error
export function t3([a, ...xs]) { return [a, xs]; } // error
export function t4([...xs]) { return xs; }
export function t5([a, ...xs]) { return [a, xs]; }
export function t6([...xs]) { return xs; }


//// [inlineDestructuringTypesRest.d.ts]
export declare function r1([a, ...[b, c]]: [string, ...[number, string?]]): (string | number | undefined)[];
export declare function r2([a, ...[b, ...cs]]: [string, ...[number, ...boolean[]]]): (string | number | boolean[])[];
export declare const [x1, ...[y1]]: [string, ...[number]];
export declare function r3([...[x]]: [...[string]]): string;
export declare function r4([...[x]]: [...string[]]): number;
export declare function p1(...[a, b]: [string, number?]): (string | number | undefined)[];
export declare const p2: (...[a, ...bs]: [string, ...number[]]) => (string | number[])[];
export declare function p3(...{ length }: {
    length: number;
}): number;
export declare function p4(...[a, b]: [string, any]): any[];
export declare function t1([...xs]: [...Iterable<string>]): any[];
export declare function t2([...xs]: [...Iterable<string>]): any[];
export declare function t3([a, ...xs]: [string, ...Set<string>]): (string | any[])[];
export declare function t4([...xs]: [...readonly string[]]): string[];
export declare function t5([a, ...xs]: [string, ...[number, boolean]]): (string | [number, boolean])[];
export declare function t6<T extends unknown[]>([...xs]: [...T]): [...T];
