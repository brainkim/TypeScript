//// [tests/cases/compiler/inlineDestructuringTypesDuplicateProperties.ts] ////

//// [inlineDestructuringTypesDuplicateProperties.ts]
// The same property may be bound more than once
function d1({ a: x: string, a: y: number }) {}
d1({ a: 123 });
function d2({ a: x: string, a: y: string }) {}
d2({ a: "" });


//// [inlineDestructuringTypesDuplicateProperties.js]
"use strict";
// The same property may be bound more than once
function d1({ a: x, a: y }) { }
d1({ a: 123 });
function d2({ a: x, a: y }) { }
d2({ a: "" });


//// [inlineDestructuringTypesDuplicateProperties.d.ts]
declare function d1({ a: x, a: y }: {
    a: string;
}): void;
declare function d2({ a: x, a: y }: {
    a: string;
}): void;
