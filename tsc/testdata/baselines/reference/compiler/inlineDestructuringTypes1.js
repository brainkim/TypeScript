//// [tests/cases/compiler/inlineDestructuringTypes1.ts] ////

//// [inlineDestructuringTypes1.ts]
interface ConnectOptions {
    timeout?: number;
}

// type, no rename
function f1({ a:: string }) {
    return a;
}

// rename and type
function f2({ a: b: string }) {
    return b;
}

// optional
function f3({ a:?: string }) {
    return a;
}

// optional, renamed
function f4({ a: b?: string }) {
    return b;
}

// typed with default
function f5({ a:: number = 0 }) {
    return a;
}

// typed rest
function f6({ a:: string, ...rest: ConnectOptions }) {
    return rest.timeout;
}

// only a typed rest
function f7({ ...rest: ConnectOptions }) {
    return rest.timeout;
}

// untyped rest
function f8({ a:: string, ...rest }) {
    return rest;
}

// nested object pattern
function f9({ a: { b:: string } }) {
    return b;
}

// whitespace and comments between the colons
function f10({ a : : string, b : /* no rename */ : number, c : ? : boolean }) {
    return [a, b, c] as const;
}

// string, numeric and computed keys
const key = "k";
function f11({ "x y": xy: string, 0: zero: number, [key]: k: boolean }) {
    return [xy, zero, k] as const;
}

// nested pattern with default
function f12({ a: { b:: string } = { b: "" } }) {
    return b;
}

function connect({
    host:: string,
    port:: number = 5432,
    user: username: string,
    password:?: string,
    ...options: ConnectOptions
}) {
    return { host, port, username, password, options };
}

f1({ a: "" });
f2({ a: "" });
f3({});
f4({});
f5({});
f6({ a: "", timeout: 1 });
f7({ timeout: 1 });
f8({ a: "" });
f9({ a: { b: "" } });
f10({ a: "", b: 1 });
f11({ "x y": "", 0: 0, k: true });
f12({});
connect({ host: "localhost", user: "me" });

// Errors
f1({ a: 1 });
f2({ b: "" });
f6({ a: "", timeout: "" });
f9({ a: { b: 1 } });
connect({ host: "localhost" });

// Arrow functions, methods, constructors, setters, signatures
const g1 = ({ a:: string }) => a;
const g2 = async ({ a:: string }, [b: number]) => a + b;
const g3 = ({ a: b: string } = { a: "" }) => b;
const g4 = cond() ? ({ a:: string }) => a : ({ a: b: number }) => b;

declare function cond(): boolean;
declare function d1({ a:: string }): void;
declare function d2([a: string, b?: number]): void;

class C {
    constructor({ a:: string }) {}
    m({ a: b: string }) { return b; }
    set s({ a:: string }) {}
}

interface I {
    m({ a:: string }): void;
    ({ a:: string }): void;
    new ({ a:: string }): I;
}

type F = ({ a:: string }) => void;

// Types that contain function types with annotated patterns of their own
function h1({ cb:: ({ x:: number }) => void }) {
    cb({ x: 1 });
    cb({ x: "" });
}

// Variable declarations
declare function load(): any;
interface Extra { extra: boolean }
const { id:: string, meta: { tags:: string[] }, ...rest: Extra } = load();
let { p:: number = 1, q: r?: string } = load();
var { v:: boolean } = load();

export { id, tags, rest, p, r, v, f1, f2, f3, f4, f5, f6, f7, f8, f9, f10, f11, f12, connect, g1, g2, g3, g4, C, I, F, h1 };


//// [inlineDestructuringTypes1.js]
// type, no rename
function f1({ a: , string }) {
    return a;
}
// rename and type
function f2({ a: b, string }) {
    return b;
}
// optional
function f3({ a:  }) {
    return a;
}
// optional, renamed
function f4({ a: b }) {
    return b;
}
// typed with default
function f5({ a: , number = 0 }) {
    return a;
}
// typed rest
function f6({ a: , string, ...rest: ConnectOptions }) {
    return rest.timeout;
}
// only a typed rest
function f7({ ...rest: ConnectOptions }) {
    return rest.timeout;
}
// untyped rest
function f8({ a: , string, ...rest }) {
    return rest;
}
// nested object pattern
function f9({ a: { b: , string } }) {
    return b;
}
// whitespace and comments between the colons
function f10({ a: , string, b:  /* no rename */, number, c:  }) {
    return [a, b, c];
}
// string, numeric and computed keys
const key = "k";
function f11({ "x y": xy, string, 0: zero, number, [key]: k, boolean }) {
    return [xy, zero, k];
}
// nested pattern with default
function f12({ a: { b: , string } = { b: "" } }) {
    return b;
}
function connect({ host: , string, port: , number = 5432, user: username, string, password:  }, ...options) {
    return { host, port, username, password, options };
}
f1({ a: "" });
f2({ a: "" });
f3({});
f4({});
f5({});
f6({ a: "", timeout: 1 });
f7({ timeout: 1 });
f8({ a: "" });
f9({ a: { b: "" } });
f10({ a: "", b: 1 });
f11({ "x y": "", 0: 0, k: true });
f12({});
connect({ host: "localhost", user: "me" });
// Errors
f1({ a: 1 });
f2({ b: "" });
f6({ a: "", timeout: "" });
f9({ a: { b: 1 } });
connect({ host: "localhost" });
// Arrow functions, methods, constructors, setters, signatures
const g1 = ({ a: , string }) => a;
const g2 = async ({ a: , string }, [b, number]) => a + b;
const g3 = ({ a: b, string } = { a: "" }) => b;
const g4 = cond() ? ({ a: , string }) => a : ({ a: b, number }) => b;
void ;
class C {
    constructor({ a: , string }) { }
    m({ a: b, string }) { return b; }
    set s({ a: , string }) { }
}
void ;
// Types that contain function types with annotated patterns of their own
function h1({ cb: , }) { }
({ x: , number }) => void ;
{
    cb({ x: 1 });
    cb({ x: "" });
}
const { id: , string, meta: { tags: , string, []:  }, ...rest: Extra } = load();
let { p: , number = 1, q: r, string } = load();
var { v: , boolean } = load();
export { id, tags, rest, p, r, v, f1, f2, f3, f4, f5, f6, f7, f8, f9, f10, f11, f12, connect, g1, g2, g3, g4, C, h1 };


//// [inlineDestructuringTypes1.d.ts]
interface ConnectOptions {
    timeout?: number;
}
declare function f1({ a: , string }: {
    a: any;
    string: any;
}): any;
declare function f2({ a: b, string }: {
    a: any;
    string: any;
}): any;
declare function f3({ a:  }?: string): any;
declare function f4({ a: b }?: string): any;
declare function f5({ a: , number }: {
    a: any;
    number?: number | undefined;
}): any;
declare function f6({ a: , string, ...rest: ConnectOptions }: {
    [x: string]: any;
    a: any;
    string: any;
}): any;
declare function f7({ ...rest: ConnectOptions }: {
    [x: string]: any;
}): any;
declare function f8({ a: , string, ...rest }: {
    [x: string]: any;
    a: any;
    string: any;
}): {
    [x: string]: any;
};
declare function f9({ a: { b: , string } }: {
    a: {
        b: any;
        string: any;
    };
}): any;
declare function f10({ a: , string, b: , number, c:  }?: boolean): readonly [any, any, any];
declare const key = "k";
declare function f11({ "x y": xy, string, 0: zero, number, [key]: k, boolean }: {
    0: any;
    boolean: any;
    k: any;
    number: any;
    string: any;
    "x y": any;
}): readonly [any, any, any];
declare function f12({ a: { b: , string } }: {
    a?: {
        b: string;
    } | undefined;
}): any;
declare function connect({ host: , string, port: , number, user: username, string, password:  }?: string, ...options: ConnectOptions): {
    host: any;
    port: any;
    username: any;
    password: any;
    options: ConnectOptions;
};
declare const g1: ({ a: , string }: {
    a: any;
    string: any;
}) => any;
declare const g2: ({ a: , string }: {
    a: any;
    string: any;
}, [b, number]: [any, any]) => Promise<any>;
declare const g3: ({ a: b, string }?: {
    a: string;
}) => string;
declare const g4: (({ a: , string }: {
    a: any;
    string: any;
}) => any) | (({ a: b, number }: {
    a: any;
    number: any;
}) => any);
declare class C {
    constructor({ a: , string }: {
        a: any;
        string: any;
    });
    m({ a: b, string }: {
        a: any;
        string: any;
    }): any;
    set s({ a: , string }: {
        a: any;
        string: any;
    });
}
interface I {
    m({ a: , string }: {
        a: any;
        string: any;
    }): void;
    ({ a: , string }: {
        a: any;
        string: any;
    }): void;
    new ({ a: , string }: {
        a: any;
        string: any;
    }): I;
}
type F = ({
    a: ;
    string: any;
});
declare function h1({ cb: , }: {
    cb: any;
}): any;
declare let r: any;
export { id, tags, rest, p, r, v, f1, f2, f3, f4, f5, f6, f7, f8, f9, f10, f11, f12, connect, g1, g2, g3, g4, C, I, F, h1 };
