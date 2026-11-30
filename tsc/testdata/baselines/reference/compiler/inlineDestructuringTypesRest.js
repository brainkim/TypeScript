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


//// [inlineDestructuringTypesRest.js]
{
    return [a, b, c];
}
r1(["", 1]);
r1(["", 1, ""]);
r1(["", ""]);
export function r2([a, string, ...[b, number, ...cs, boolean, []]]) { return [a, b, cs]; }
r2(["", 1, true, false]);
export const [x1, string, ...[y1, number]] = ["", 1];
// A rest element with both a nested pattern and a type of its own
export function r3([...[x, string], [string]]) { return x; }
export function r4([...[x, number], string, []]) { return x; }
{
    return [a, b];
}
p1("");
p1("", 1);
p1(1);
export const p2 = (...[a, string, ...bs, number, []]) => [a, bs];
p2("", 1, 2);
export function p3(...{ length: , number }) { return length; }
export function p4(...[a, string, b]) { return [a, b]; }


//// [inlineDestructuringTypesRest.d.ts]
export declare function r1([a, string, ...[b, number, c]]?: string): any;
export declare function r2([a, string, ...[b, number, ...cs, boolean, []]]: [any, any, ...[any, any, any, any, Iterable<any, void, undefined>][]]): any[];
export declare const [x1, string, ...[y1, number]]: [string, number];
export declare function r3([...[x, string], [string]]: [[any, any], [any]]): [any, any];
export declare function r4([...[x, number], string, []]: [[any, any], any, Iterable<any, void, undefined>]): [any, any];
export declare function p1(...[a, string, b]?: number): any;
export declare const p2: (a: any, string: any, bs_2: any, number: any, arg_4: Iterable<any, void, undefined>) => any[];
export declare function p3(...{ length: , number }: {
    length: any;
    number: any;
}): number;
export declare function p4(...[a, string, b]: [any, any, any]): any[];
