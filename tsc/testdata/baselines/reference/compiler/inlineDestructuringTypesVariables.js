//// [tests/cases/compiler/inlineDestructuringTypesVariables.ts] ////

//// [inlineDestructuringTypesVariables.ts]
interface P { a: string; b: number }
declare const p: P;
declare const record: Record<string, string>;
declare const maybe: { a?: string };

// A variable whose bindings are all typed is checked like one with the type written out
const { a: i1: string } = p;
const { a: o1 }: { a: string } = p;
const { a: i2: number } = p; // error
const { a: o2 }: { a: number } = p; // error
const { a: i3: string } = record; // error
const { a: o3 }: { a: string } = record; // error
const { a: i4?: string } = maybe;
const { a: o4 }: { a?: string } = maybe;
const { a: i5: string } = { a: "", b: 1 }; // error
const { a: o5 }: { a: string } = { a: "", b: 1 }; // error
const { a: i6: (x: number) => void } = { a: x => { x.toFixed(); } };
const { a: o6 }: { a: (x: number) => void } = { a: x => { x.toFixed(); } };
export const { a: i7: string, ...ri: { b: number } } = p;
export const { a: o7, ...ro }: { a: string } & { b: number } = p;
let { a: i8: string | number } = p;
let { a: o8 }: { a: string | number } = p;
i8.length;
o8.length;

// With an untyped binding, the variable has the type of its initializer
const { a: m1: string, b: m2 } = p;
const { a: m3: string, c: m4 } = { a: "", c: 1, d: 2 }; // error
const { a: m5, c: m6 } = { a: "", c: 1, d: 2 }; // error

// Nothing to write out: the variable of a 'for...of' takes its type from the array
for (const { a: f1 } of [p]) { f1.length; }

class C {
    m(x: any) {
        const { a: t1: this } = x; // error
        const { a: t2 }: { a: this } = x; // error
    }
}


//// [inlineDestructuringTypesVariables.js]
// A variable whose bindings are all typed is checked like one with the type written out
const { a: i1, string } = p;
const { a: o1 } = p;
const { a: i2, number } = p; // error
const { a: o2 } = p; // error
const { a: i3, string } = record; // error
const { a: o3 } = record; // error
const { a: i4, string } = maybe;
const { a: o4 } = maybe;
const { a: i5, string } = { a: "", b: 1 }; // error
const { a: o5 } = { a: "", b: 1 }; // error
const { a: i6, };
(x) => void ;
{
    a: x => { x.toFixed(); };
}
;
const { a: o6 } = { a: x => { x.toFixed(); } };
export const { a: i7, string, ...ri: { b: number } } = p;
export const { a: o7, ...ro } = p;
let { a: i8, string };
 | number;
p;
let { a: o8 } = p;
i8.length;
o8.length;
// With an untyped binding, the variable has the type of its initializer
const { a: m1, string, b: m2 } = p;
const { a: m3, string, c: m4 } = { a: "", c: 1, d: 2 }; // error
const { a: m5, c: m6 } = { a: "", c: 1, d: 2 }; // error
// Nothing to write out: the variable of a 'for...of' takes its type from the array
for (const { a: f1 } of [p]) {
    f1.length;
}
class C {
    m(x) {
        const { a: t1, this:  } = x; // error
        const { a: t2 } = x; // error
    }
}


//// [inlineDestructuringTypesVariables.d.ts]
interface P {
    a: string;
    b: number;
}
export declare const { a: i7, string, ...ri: { b: number } }: P;
export declare const { a: o7, ...ro }: {
    a: string;
} & {
    b: number;
};
export {};
