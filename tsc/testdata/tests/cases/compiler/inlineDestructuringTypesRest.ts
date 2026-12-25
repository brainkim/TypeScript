// @target: esnext
// @strict: true
// @declaration: true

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
