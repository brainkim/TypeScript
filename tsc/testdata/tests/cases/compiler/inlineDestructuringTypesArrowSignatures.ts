// @target: esnext
// @strict: true
// @declaration: true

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
