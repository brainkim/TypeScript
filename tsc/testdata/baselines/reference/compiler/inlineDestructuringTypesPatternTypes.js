//// [tests/cases/compiler/inlineDestructuringTypesPatternTypes.ts] ////

//// [inlineDestructuringTypesPatternTypes.ts]
// A typed object rest does not have the properties bound beside it
interface Props { variant: string; size: number }
export function button({ variant:: string, ...rest: Props }) {
    return rest.variant;
}
button({ variant: "a", size: 1 });
export function button2({ variant:: string, ...rest: { size: number } }) {
    return rest.size;
}
export function button3<T>({ variant:: string, ...rest: T }) { return rest; }
export function button4<T>({ variant:: string, ...rest: Omit<T, "variant"> }) { return rest; }

// A computed property name that is not a literal does not declare a property
let key = "k";
export function k1({ [key]: x: number }) { return x; }
k1({});
k1({ k: "" });
declare const n: number;
export function k2({ [n]: x: string, a:: boolean }) { return x; }
declare const k: string;
const { a:: string, [k]: v } = { a: "", other: 1 };
const { a: a2, [k]: v2 } = { a: "", other: 1 };

// A nested pattern with inline types and a default has the type of its pattern
export function n1({ a: { b:: string | number } = { b: "" } }) {}
n1({ a: { b: 1 } });
export function n2([[x: string | number] = [""]]) {}
n2([[1]]);
export function n3({ a: { b:: number } = { b: "" } }) {}
export function n4({ a: { b:: number, c } = { b: 1, c: "" } }: { a?: { b: number; c: string } }) {}


//// [inlineDestructuringTypesPatternTypes.js]
export function button({ variant: , string, ...rest: Props }) {
    return rest.variant;
}
button({ variant: "a", size: 1 });
export function button2({ variant: , string, ...rest: { size: number } }) {
    return rest.size;
}
export function button3({ variant: , string, ...rest: T }) { return rest; }
 > ;
{
    return rest;
}
// A computed property name that is not a literal does not declare a property
let key = "k";
export function k1({ [key]: x, number }) { return x; }
k1({});
k1({ k: "" });
export function k2({ [n]: x, string, a: , boolean }) { return x; }
const { a: , string, [k]: v } = { a: "", other: 1 };
const { a: a2, [k]: v2 } = { a: "", other: 1 };
// A nested pattern with inline types and a default has the type of its pattern
export function n1({ a: { b: , string } }, , number, { b: , "":  }) { }
n1({ a: { b: 1 } });
[""];
{ }
n2([[1]]);
export function n3({ a: { b: , number } = { b: "" } }) { }
export function n4({ a: { b: , number, c } = { b: 1, c: "" } }) { }


//// [inlineDestructuringTypesPatternTypes.d.ts]
export declare function button({ variant: , string, ...rest: Props }: {
    [x: string]: any;
    string: any;
    variant: any;
}): any;
export declare function button2({ variant: , string, ...rest: { size: number } }: {
    [x: string]: any;
    string: any;
    variant: any;
}): any;
export declare function button3<T>({ variant: , string, ...rest: T }: {
    [x: string]: any;
    string: any;
    variant: any;
}): any;
export declare function button4<T>({ variant: , string, ...rest: Omit }: {
    [x: string]: any;
    string: any;
    variant: any;
}, : any, T: any, : any): any;
declare let key: string;
export declare function k1({ [key]: x, number }: {
    number: any;
}): any;
declare const n: number;
export declare function k2({ [n]: x, string, a: , boolean }: {
    a: any;
    boolean: any;
    string: any;
}): any;
export declare function n1({ a: { b: , string } }: {
    a: {
        b: any;
        string: any;
    };
}, : any, number: any, { b: , "":  }: {
    "": any;
    b: any;
}): void;
export declare function n2([[x, string]]: [[any, any]], : any, number: any): any;
export declare function n3({ a: { b: , number } }: {
    a?: {
        b: string;
    } | undefined;
}): void;
export declare function n4({ a: { b: , number, c } }: {
    a?: {
        b: number;
        c: string;
    };
}): void;
export {};
