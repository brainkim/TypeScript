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
export function button({ variant, ...rest }) {
    return rest.variant;
}
button({ variant: "a", size: 1 });
export function button2({ variant, ...rest }) {
    return rest.size;
}
export function button3({ variant, ...rest }) { return rest; }
export function button4({ variant, ...rest }) { return rest; }
// A computed property name that is not a literal does not declare a property
let key = "k";
export function k1({ [key]: x }) { return x; }
k1({});
k1({ k: "" });
export function k2({ [n]: x, a }) { return x; }
const { a, [k]: v } = { a: "", other: 1 };
const { a: a2, [k]: v2 } = { a: "", other: 1 };
// A nested pattern with inline types and a default has the type of its pattern
export function n1({ a: { b } = { b: "" } }) { }
n1({ a: { b: 1 } });
export function n2([[x] = [""]]) { }
n2([[1]]);
export function n3({ a: { b } = { b: "" } }) { }
export function n4({ a: { b, c } = { b: 1, c: "" } }) { }


//// [inlineDestructuringTypesPatternTypes.d.ts]
interface Props {
    variant: string;
    size: number;
}
export declare function button({ variant, ...rest }: {
    variant: string;
} & Props): any;
export declare function button2({ variant, ...rest }: {
    variant: string;
} & {
    size: number;
}): number;
export declare function button3<T>({ variant, ...rest }: {
    variant: string;
} & T): Omit<{
    variant: string;
} & T, "variant">;
export declare function button4<T>({ variant, ...rest }: {
    variant: string;
} & Omit<T, "variant">): Omit<{
    variant: string;
} & Omit<T, "variant">, "variant">;
declare let key: string;
export declare function k1({ [key]: x }: {
    [x: string]: number;
}): number;
declare const n: number;
export declare function k2({ [n]: x, a }: {
    [x: number]: string;
    a: boolean;
}): string;
export declare function n1({ a: { b } }: {
    a?: {
        b: string | number;
    } | undefined;
}): void;
export declare function n2([[x]]: [([string | number] | undefined)?]): void;
export declare function n3({ a: { b } }: {
    a?: {
        b: number;
    } | undefined;
}): void;
export declare function n4({ a: { b, c } }: {
    a?: {
        b: number;
        c: string;
    };
}): void;
export {};
