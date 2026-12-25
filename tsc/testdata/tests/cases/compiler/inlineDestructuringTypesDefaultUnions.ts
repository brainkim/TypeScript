// @target: esnext
// @strict: true
// @declaration: true

// Only an optional element before a required one gains `undefined`, as another member of a union
export function f1({ mode:: "fast" | "safe" = "safe" }) { return mode; }
export function f2({ cb:: (() => void) | null = null }) { return cb; }
export function f3([a: string | number = 0, b: number]) { return [a, b]; }
export function f4([a?: string | number, b: number]) { return [a, b]; }
export function f5({ a: { b }: { b: string } | { b: number } = { b: "" } }) { return b; }

// Other types
export function f6({ cb:: () => void = () => {} }) { return cb; }
export function f7({ k:: keyof { a: 1 } = "a" }) { return k; }
export function f8({ p:: ("a" | "b") = "a" }) { return p; }
