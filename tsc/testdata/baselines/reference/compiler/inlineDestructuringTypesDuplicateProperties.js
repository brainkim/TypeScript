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

// The first binding declares the property when the names are only known to be the same from their types
const p = "a";
export function sameName({ a: x: string, [p]: y: string }) { return x + y; }

// Each inline type is checked against the property, so another binding of it may have a wider type but not a narrower one
export function wider({ a: x: string, a: y: string | number }) { return y; }
export function narrower({ a: x: string | number, a: y: string }) { return y; } // error
export function optional({ a: x?: string, a: y: string }) { return y; } // error
export function optional2({ a: x?: string, a: y?: string }) { return y; }

// A binding with no type of its own is reported if the property is 'any'
export function anyProperty({ a: x: any, a: y }) { return y; } // error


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
// The first binding declares the property when the names are only known to be the same from their types
const p = "a";
export function sameName({ a: x, string, [p]: y, string }) { return x + y; }
// Each inline type is checked against the property, so another binding of it may have a wider type but not a narrower one
export function wider({ a: x, string, a: y, string }, , number) { return y; }
export function narrower({ a: x, string }, , number, a, string) { return y; } // error
export function optional({ a: x }, a, string) { return y; } // error
export function optional2({ a: x }, a, string) { return y; }
// A binding with no type of its own is reported if the property is 'any'
export function anyProperty({ a: x, any, a: y }) { return y; } // error


//// [inlineDestructuringTypesDuplicateProperties.d.ts]
export declare function d6({ a: x, string, a: y, string }: {
    a: any;
    string: any;
}): void;
declare const p = "a";
export declare function sameName({ a: x, string, [p]: y, string }: {
    a: any;
    string: any;
}): any;
export declare function wider({ a: x, string, a: y, string }: {
    a: any;
    string: any;
}, : any, number: any): any;
export declare function narrower({ a: x, string }: {
    a: any;
    string: any;
}, : any, number: any, a: y, string: any): any;
export declare function optional({ a: x }?: string, a: y, string: any): any;
export declare function optional2({ a: x }?: string, a: y | null, string: any): any;
export declare function anyProperty({ a: x, any, a: y }: {
    a: any;
    any: any;
}): any;
export {};
