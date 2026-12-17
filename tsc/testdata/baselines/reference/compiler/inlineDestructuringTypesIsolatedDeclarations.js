//// [tests/cases/compiler/inlineDestructuringTypesIsolatedDeclarations.ts] ////

//// [inlineDestructuringTypesIsolatedDeclarations.ts]
declare const anyObj: any;
type Id = string;

export const { id:: Id } = anyObj;
export const g1 = ({ a:: Id }): void => {};
export function g2({ a:: Id }): void {}
export class C {
    get x(): { a: Id } { return anyObj; }
    set x({ a:: Id }) {}
}


//// [inlineDestructuringTypesIsolatedDeclarations.js]
export const { id } = anyObj;
export const g1 = ({ a }) => { };
export function g2({ a }) { }
export class C {
    get x() { return anyObj; }
    set x({ a }) { }
}


//// [inlineDestructuringTypesIsolatedDeclarations.d.ts]
type Id = string;
export declare const id: Id;
export declare const g1: ({ a }: {
    a: Id;
}) => void;
export declare function g2({ a }: {
    a: Id;
}): void;
export declare class C {
    get x(): {
        a: Id;
    };
    set x({ a }: {
        a: Id;
    });
}
export {};
