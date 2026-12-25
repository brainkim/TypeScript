//// [tests/cases/compiler/inlineDestructuringTypesObjectRest.ts] ////

//// [inlineDestructuringTypesObjectRest.ts]
interface Props { variant: string; size: number }

// The type of an object rest is part of the type of the parameter, and the rest is what the other elements leave of it
export function f1<T>({ variant:: string, ...rest: T }) { return rest; }
export function w1<T>({ variant, ...rest }: { variant: string } & T) { return rest; }
export function f2<T extends object>({ variant:: string, ...rest: T & { size: number } }) { return rest; }
export function f3<T>({ variant:: string, ...rest: Omit<T, "variant"> }) { return rest; }
export function f4<K extends keyof Props>({ size:: number, ...rest: Pick<Props, K> }) { return rest; }
export function f5<T>({ ...rest: T }) { return rest; }
export function f6<T>({ variant:: string, ...rest: Readonly<T> }) { return rest; }
export function f7<T>({ variant:: string, ...rest: { value: T } }) { return { variant, rest }; }
f1({ variant: "", size: 1 }).size;
w1({ variant: "", size: 1 }).size;
f1({ variant: "", size: 1 }).variant; // error
w1({ variant: "", size: 1 }).variant; // error
f1<{ variant: number }>({ variant: "" }); // error
w1<{ variant: number }>({ variant: "" }); // error

// The same with types that are not generic
interface Clash { variant: number; size: number }
export function g1({ variant:: string, ...rest: Props }) { return rest.size; }
export function g2({ variant:: string, ...rest: Props }) { return rest.variant; } // error
export function g3({ variant:: string, ...rest: Clash }) { return rest.size; }
export function v3({ variant, ...rest }: { variant: string } & Clash) { return rest.size; }
g1({ variant: "", size: 1 });
g1({ variant: "" }); // error
g1({ variant: "", size: "" }); // error
g3({ variant: "", size: 1 }); // error
v3({ variant: "", size: 1 }); // error
export function g4({ p: { variant:: string, ...rest: Props } }) { return rest; }
export function g5({ variant:: string, ...rest: Props } = { variant: "", size: 1 }) { return rest; }
export const g6 = ({ variant:: string, ...rest: Props }) => ({ variant, rest });

// Where the value has a type of its own, the rest is checked against it
declare const props: { variant: string; size: string };
const { variant:: string, ...rest1: { size: number } } = props; // error
const { variant: variant2, ...rest2: Props } = { variant: "", size: 1 }; // error
export function h1({ variant:: string, ...rest: { size: number } }: { variant: string; size: string }) {} // error
declare function call(cb: (x: { variant: string; size: string }) => void): void;
call(({ variant:: string, ...rest: { size: number } }) => {}); // error
call(({ variant, ...rest: { size: number } }) => {}); // error
call(({ variant:: string, ...rest: { size: string } }) => { rest.size.length; });

// A parameter with an untyped binding takes its type from its default value or its context, and otherwise from its pattern
export function i1({ variant = "a", ...rest: { size: string } } = { variant: "b", size: 1 }) { return rest; } // error
export const i2 = ({ variant = "a", ...rest: { size: string } } = { variant: "b", size: 1 }) => rest; // error
export function i3({ variant = "a", ...rest: Props }) { return rest; }
export const i4 = ({ variant = "a", ...rest: Props }) => rest;
export const i5 = { m({ variant = "a", ...rest: Props }) { return rest; } };


//// [inlineDestructuringTypesObjectRest.js]
// The type of an object rest is part of the type of the parameter, and the rest is what the other elements leave of it
export function f1({ variant: , string, ...rest: T }) { return rest; }
export function w1({ variant, ...rest }) { return rest; }
export function f2({ variant: , string, ...rest: T }, , { size: number }) { return rest; }
 > ;
{
    return rest;
}
 > ;
{
    return rest;
}
export function f5({ ...rest: T }) { return rest; }
 > ;
{
    return rest;
}
export function f7({ variant: , string, ...rest: { value: T } }) { return { variant, rest }; }
f1({ variant: "", size: 1 }).size;
w1({ variant: "", size: 1 }).size;
f1({ variant: "", size: 1 }).variant; // error
w1({ variant: "", size: 1 }).variant; // error
f1({ variant: "" }); // error
w1({ variant: "" }); // error
export function g1({ variant: , string, ...rest: Props }) { return rest.size; }
export function g2({ variant: , string, ...rest: Props }) { return rest.variant; } // error
export function g3({ variant: , string, ...rest: Clash }) { return rest.size; }
export function v3({ variant, ...rest }) { return rest.size; }
g1({ variant: "", size: 1 });
g1({ variant: "" }); // error
g1({ variant: "", size: "" }); // error
g3({ variant: "", size: 1 }); // error
v3({ variant: "", size: 1 }); // error
export function g4({ p: { variant: , string, ...rest: Props } }) { return rest; }
export function g5({ variant: , string, ...rest: Props } = { variant: "", size: 1 }) { return rest; }
export const g6 = ({ variant: , string, ...rest: Props }) => ({ variant, rest });
const { variant: , string, ...rest1: { size: number } } = props; // error
const { variant: variant2, ...rest2: Props } = { variant: "", size: 1 }; // error
export function h1({ variant: , string, ...rest: { size: number } }) { } // error
call(({ variant: , string, ...rest: { size: number } }) => { }); // error
call(({ variant, ...rest: { size: number } }) => { }); // error
call(({ variant: , string, ...rest: { size: string } }) => { rest.size.length; });
// A parameter with an untyped binding takes its type from its default value or its context, and otherwise from its pattern
export function i1({ variant = "a", ...rest: { size: string } } = { variant: "b", size: 1 }) { return rest; } // error
export const i2 = ({ variant = "a", ...rest: { size: string } } = { variant: "b", size: 1 }) => rest; // error
export function i3({ variant = "a", ...rest: Props }) { return rest; }
export const i4 = ({ variant = "a", ...rest: Props }) => rest;
export const i5 = { m({ variant = "a", ...rest: Props }) { return rest; } };


//// [inlineDestructuringTypesObjectRest.d.ts]
interface Props {
    variant: string;
    size: number;
}
export declare function f1<T>({ variant: , string, ...rest: T }: {
    [x: string]: any;
    string: any;
    variant: any;
}): any;
export declare function w1<T>({ variant, ...rest }: {
    variant: string;
} & T): Omit<{
    variant: string;
} & T, "variant">;
export declare function f2<T extends object>({ variant: , string, ...rest: T }: {
    [x: string]: any;
    string: any;
    variant: any;
}, : any, { size: number }: {
    size: any;
}): any;
export declare function f3<T>({ variant: , string, ...rest: Omit }: {
    [x: string]: any;
    string: any;
    variant: any;
}, : any, T: any, : any): any;
export declare function f4<K extends keyof Props>({ size: , number, ...rest: Pick }: {
    [x: string]: any;
    number: any;
    size: any;
}, : any, Props: any, K: any): any;
export declare function f5<T>({ ...rest: T }: {
    [x: string]: any;
}): any;
export declare function f6<T>({ variant: , string, ...rest: Readonly }: {
    [x: string]: any;
    string: any;
    variant: any;
}, : any, T: any): any;
export declare function f7<T>({ variant: , string, ...rest: { value: T } }: {
    [x: string]: any;
    string: any;
    variant: any;
}): {
    variant: any;
    rest: any;
};
interface Clash {
    variant: number;
    size: number;
}
export declare function g1({ variant: , string, ...rest: Props }: {
    [x: string]: any;
    string: any;
    variant: any;
}): any;
export declare function g2({ variant: , string, ...rest: Props }: {
    [x: string]: any;
    string: any;
    variant: any;
}): any;
export declare function g3({ variant: , string, ...rest: Clash }: {
    [x: string]: any;
    string: any;
    variant: any;
}): any;
export declare function v3({ variant, ...rest }: {
    variant: string;
} & Clash): number;
export declare function g4({ p: { variant: , string, ...rest: Props } }: {
    p: {
        [x: string]: any;
        string: any;
        variant: any;
    };
}): any;
export declare function g5({ variant: , string, ...rest: Props }?: {
    variant: string;
    size: number;
}): any;
export declare const g6: ({ variant: , string, ...rest: Props }: {
    [x: string]: any;
    string: any;
    variant: any;
}) => {
    variant: any;
    rest: any;
};
declare const { variant: variant2, ...rest2: Props }: {
    variant: string;
    size: number;
};
export declare function h1({ variant: , string, ...rest: { size: number } }: {
    variant: string;
    size: string;
}): void;
export declare function i1({ variant, ...rest: { size: string } }?: {
    variant?: string;
    size: number;
}): any;
export declare const i2: ({ variant, ...rest: { size: string } }?: {
    variant?: string;
    size: number;
}) => any;
export declare function i3({ variant, ...rest: Props }: {
    [x: string]: any;
    variant?: string | undefined;
}): any;
export declare const i4: ({ variant, ...rest: Props }: {
    [x: string]: any;
    variant?: string | undefined;
}) => any;
export declare const i5: {
    m({ variant, ...rest: Props }: {
        [x: string]: any;
        variant?: string | undefined;
    }): any;
};
export {};
