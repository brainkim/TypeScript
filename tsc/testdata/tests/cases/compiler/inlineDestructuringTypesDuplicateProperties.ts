// @target: esnext
// @strict: true
// @declaration: true

// The same property may be bound more than once
function d1({ a: x: string, a: y: number }) {}
d1({ a: 123 });
function d2({ a: x: string, a: y: string }) {}
d2({ a: "" });
