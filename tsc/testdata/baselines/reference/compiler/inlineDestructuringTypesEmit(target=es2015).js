//// [tests/cases/compiler/inlineDestructuringTypesEmit.ts] ////

//// [inlineDestructuringTypesEmit.ts]
interface R { z?: number }

export function f({ a:: string, b: c?: number, d:: number = 0, ...rest: R }, [x: number, y?: string, ...zs: boolean[]]) {
    return [a, c, d, rest, x, y, zs] as const;
}

export const g = ({ a: { b:: string } }) => b;

export const { p:: string, q: [r: number] } = { p: "", q: [1] as [number] };

export class C {
    constructor(public x: number, { a:: string }) {}
}


//// [inlineDestructuringTypesEmit.js]
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
export function f(_a, _b) {
    var { a, b: c, d = 0 } = _a, rest = __rest(_a, ["a", "b", "d"]);
    var x = _b[0], y = _b[1], zs = _b.slice(2);
    return [a, c, d, rest, x, y, zs];
}
export const g = ({ a: { b } }) => b;
export const { p, q: [r] } = { p: "", q: [1] };
export class C {
    constructor(x, { a }) {
        this.x = x;
    }
}
//# sourceMappingURL=inlineDestructuringTypesEmit.js.map