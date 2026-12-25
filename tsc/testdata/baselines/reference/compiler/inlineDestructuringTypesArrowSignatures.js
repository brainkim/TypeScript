//// [tests/cases/compiler/inlineDestructuringTypesArrowSignatures.ts] ////

//// [inlineDestructuringTypesArrowSignatures.ts]
// A function expression whose parameters are annotated by their patterns is declared with its parameters as written,
// as one with type annotations is
export const a1 = (...[a: string, b: number]) => a + b;
export const a2 = ({ a:: string }, ...[b: number]) => a + b;
export const a3 = ([a: string, ...[b: number]]) => a + b;
export const a4 = ({ a:: string } = { a: "" }, [b: number]) => a + b;
export const a5 = function ({ a:: string, b: c?: number }) { return c; };
export const o = { m: ({ a:: string }) => a };
export const w1 = (...[a, b]: [string, number]) => a + b;

// A pattern with a binding that has no type of its own is left to the checker
export const p1 = ({ a:: string, b = 0 }) => a + b;
export const p2 = (...[a: string, b]) => a + b;


//// [inlineDestructuringTypesArrowSignatures.js]
// A function expression whose parameters are annotated by their patterns is declared with its parameters as written,
// as one with type annotations is
export const a1 = (...[a, b]) => a + b;
export const a2 = ({ a }, ...[b]) => a + b;
export const a3 = ([a, ...[b]]) => a + b;
export const a4 = ({ a } = { a: "" }, [b]) => a + b;
export const a5 = function ({ a, b: c }) { return c; };
export const o = { m: ({ a }) => a };
export const w1 = (...[a, b]) => a + b;
// A pattern with a binding that has no type of its own is left to the checker
export const p1 = ({ a, b = 0 }) => a + b;
export const p2 = (...[a, b]) => a + b;


//// [inlineDestructuringTypesArrowSignatures.d.ts]
export declare const a1: (...[a, b]: [string, number]) => string;
export declare const a2: ({ a }: {
    a: string;
}, ...[b]: [number]) => string;
export declare const a3: ([a, ...[b]]: [string, number]) => string;
export declare const a4: ({ a }: {
    a: string;
} | undefined, [b]: [number]) => string;
export declare const a5: ({ a, b: c }: {
    a: string;
    b?: number | undefined;
}) => number | undefined;
export declare const o: {
    m: ({ a }: {
        a: string;
    }) => string;
};
export declare const w1: (...[a, b]: [string, number]) => string;
export declare const p1: ({ a, b }: {
    a: string;
    b?: number | undefined;
}) => string;
export declare const p2: (a: string, b: any) => string;
