// @target: esnext
// @strict: true
// @declaration: true
// @isolatedDeclarations: true

declare const anyObj: any;
type Id = string;

export const { id:: Id } = anyObj;
export const g1 = ({ a:: Id }): void => {};
export function g2({ a:: Id }): void {}
export class C {
    get x(): { a: Id } { return anyObj; }
    set x({ a:: Id }) {}
}
