//// [tests/cases/compiler/inlineDestructuringTypesThisTypes.ts] ////

//// [inlineDestructuringTypesThisTypes.ts]
// As in 'm({ a }: { a: this })', an object type cannot refer to the 'this' type of a class
export class C {
    x = 1;
    m({ a:: this }) { return a; } // error
    n([a: this]) { return a; }
    // The context types the parameter, so 'this' is only the type of a variable
    o(call: (cb: (p: { a: C; b: number }) => void) => void) {
        call(({ a:: C, b }) => a.x + b);
    }
    p(self: this, call: <T>(value: T, cb: (p: { a: T; b: number }) => void) => void) {
        call(self, ({ a:: this, b }) => a.x + b);
        call(self, ({ a:: this, b:: number }) => a.x + b); // error
    }
    q({ a:: this, b = 1 }) { return a; } // error
}
export class D extends C {
    y = 1;
}
new D().n([new D()]).y;
new D().n([new C()]); // error


//// [inlineDestructuringTypesThisTypes.js]
// As in 'm({ a }: { a: this })', an object type cannot refer to the 'this' type of a class
export class C {
    x = 1;
    m({ a }) { return a; } // error
    n([a]) { return a; }
    // The context types the parameter, so 'this' is only the type of a variable
    o(call) {
        call(({ a, b }) => a.x + b);
    }
    p(self, call) {
        call(self, ({ a, b }) => a.x + b);
        call(self, ({ a, b }) => a.x + b); // error
    }
    q({ a, b = 1 }) { return a; } // error
}
export class D extends C {
    y = 1;
}
new D().n([new D()]).y;
new D().n([new C()]); // error


//// [inlineDestructuringTypesThisTypes.d.ts]
export declare class C {
    x: number;
    m({ a }: {
        a: this;
    }): any;
    n([a]: [this]): this;
    o(call: (cb: (p: {
        a: C;
        b: number;
    }) => void) => void): void;
    p(self: this, call: <T>(value: T, cb: (p: {
        a: T;
        b: number;
    }) => void) => void): void;
    q({ a, b }: {
        a: this;
        b?: number | undefined;
    }): any;
}
export declare class D extends C {
    y: number;
}
