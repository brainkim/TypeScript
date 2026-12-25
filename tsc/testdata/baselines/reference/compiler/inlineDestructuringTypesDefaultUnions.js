//// [tests/cases/compiler/inlineDestructuringTypesDefaultUnions.ts] ////

//// [inlineDestructuringTypesDefaultUnions.ts]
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


//// [inlineDestructuringTypesDefaultUnions.js]
// Only an optional element before a required one gains `undefined`, as another member of a union
export function f1({ mode: , "fast":  }, , , ) { return mode; }
(() => void ) | null;
null;
{
    return cb;
}
{
    return [a, b];
}
{
    return [a, b];
}
export function f5({ a: { b }, }, { b: string }, , { b: number } = { b: "" }) { return b; }
() => void ;
() => { };
{
    return cb;
}
export function f7({ k: , keyof }, { a: , 1:  } = "a") { return k; }
("a" | "b") = "a";
{
    return p;
}


//// [inlineDestructuringTypesDefaultUnions.d.ts]
export declare function f1({ mode: , "fast":  }: {
    fast: any;
    mode: any;
}, : any, : any, : any): any;
export declare function f2({ cb: , }: {
    cb: any;
}): any;
export declare function f3([a, string]: [any, any], : any, number: number | undefined, b: number): any;
export declare function f4([a]?: string | number, b: number): any;
export declare function f5({ a: { b }, }: {
    a: {
        b: any;
    };
}, { b: string }: {
    b: any;
}, : any, { b: number }?: {
    b: string;
}): any;
export declare function f6({ cb: , }: {
    cb: any;
}): any;
export declare function f7({ k: , keyof }: {
    k: any;
    keyof: any;
}, { a: , 1:  }?: string): any;
export declare function f8({ p: , }: {
    p: any;
}): any;
