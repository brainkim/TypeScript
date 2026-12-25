//// [tests/cases/compiler/inlineDestructuringTypesDuplicateProperties.ts] ////

//// [inlineDestructuringTypesDuplicateProperties.ts]
// The same property may be bound more than once
function d1({ a: x: string, a: y: number }) {}
d1({ a: 123 });
function d2({ a: x: string, a: y: string }) {}
d2({ a: "" });

// An element with no type has that of the property, whichever element declares it
function d3({ a: x: string, a: y }) { return y.length; }
function d4({ a: { x:: string }, a: y }) { return y.x.length; }
function d5({ a: x, a: y: string }) {} // error, for 'x'
function d7({ a: { b = 1 }, a: y, z:: number }) { return y.b?.toFixed(); }
export function d6({ a: x: string, a: y: string }) {}


// A computed name of a property that another binding declares
const k = "a";
function computed({ a: x: string, [k]: y: number }) { return y; } // error
function computed2({ a: x: string, [k]: y: string }) { return y; }


//// [inlineDestructuringTypesDuplicateProperties.js]
// The same property may be bound more than once
function d1({ a: x, string, a: y, number }) { }
d1({ a: 123 });
function d2({ a: x, string, a: y, string }) { }
d2({ a: "" });
// An element with no type has that of the property, whichever element declares it
function d3({ a: x, string, a: y }) { return y.length; }
function d4({ a: { x: , string }, a: y }) { return y.x.length; }
function d5({ a: x, a: y, string }) { } // error, for 'x'
function d7({ a: { b = 1 }, a: y, z: , number }) { return y.b?.toFixed(); }
export function d6({ a: x, string, a: y, string }) { }
// A computed name of a property that another binding declares
const k = "a";
function computed({ a: x, string, [k]: y, number }) { return y; } // error
function computed2({ a: x, string, [k]: y, string }) { return y; }


//// [inlineDestructuringTypesDuplicateProperties.d.ts]
export declare function d6({ a: x, string, a: y, string }: {
    a: any;
    string: any;
}): void;
