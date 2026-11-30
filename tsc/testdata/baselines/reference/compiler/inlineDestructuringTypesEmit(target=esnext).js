//// [tests/cases/compiler/inlineDestructuringTypesEmit.ts] ////

//// [inlineDestructuringTypesEmit.ts]
interface R { z?: number }

export function f({ a:: string, b: c?: number, d:: number = 0, ...rest: R }, [x: number, y?: string, ...zs: boolean[]]) {
    return [a, c, d, rest, x, y, zs] as const;
}

export const g = ({ a: { b:: string } }) => b;

export const { p:: string, q: [r: number] } = { p: "", q: [1] as [number] };

export class C {
    constructor(public x: number, { a:: string }) {}
}


//// [inlineDestructuringTypesEmit.js]
export function f({ a, b: c, d = 0, ...rest }, [x, y, ...zs]) {
    return [a, c, d, rest, x, y, zs];
}
export const g = ({ a: { b } }) => b;
export const { p, q: [r] } = { p: "", q: [1] };
export class C {
    x;
    constructor(x, { a }) {
        this.x = x;
    }
}
//# sourceMappingURL=inlineDestructuringTypesEmit.js.map