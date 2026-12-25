//// [tests/cases/compiler/inlineDestructuringTypesJSDoc.ts] ////

//// [inlineDestructuringTypesJSDoc.ts]
// The documentation of a binding documents the property it declares
export function f1({
    /** The user's name. */
    name:: string,
    /**
     * A display name.
     * @deprecated Use `name`.
     */
    displayName:?: string,
    // A line comment is not documentation.
    age:: number,
    /** Where they live. */
    address: {
        /** The city. */
        city:: string,
    },
}) {}

// including in a pattern whose type is left to the checker,
export function f2({
    /** Documented. */
    a:: string,
    b = 0,
}) {}

// and in a function expression.
export const f3 = ({
    /** Documented. */
    a:: string,
}) => a;

// As with other declarations, a comment on the line of the preceding token is not written on its own
export function f4({ /** On the same line. */ a:: string }) {}

// A binding with no inline type is documented as before
export function f5({ /** Not a property. */ a }: { a: string }) {}


//// [inlineDestructuringTypesJSDoc.js]
// The documentation of a binding documents the property it declares
export function f1({ 
/** The user's name. */
name: , string, 
/**
 * A display name.
 * @deprecated Use `name`.
 */
displayName:  }, 
// A line comment is not documentation.
age, number, 
/** Where they live. */
address) { }
// including in a pattern whose type is left to the checker,
export function f2({ 
/** Documented. */
a: , string, b = 0, }) { }
// and in a function expression.
export const f3 = ({ 
/** Documented. */
a: , string, }) => a;
// As with other declarations, a comment on the line of the preceding token is not written on its own
export function f4({ /** On the same line. */ a: , string }) { }
// A binding with no inline type is documented as before
export function f5({ /** Not a property. */ a }) { }


//// [inlineDestructuringTypesJSDoc.d.ts]
export declare function f1({ 
/** The user's name. */
name: , string, 
/**
 * A display name.
 * @deprecated Use `name`.
 */
displayName:  }?: string, age: , number: any, 
/** Where they live. */
address: {
    /** The city. */
    city: ;
    string: any;
}): void;
export declare function f2({ 
/** Documented. */
a: , string, b, }: {
    a: any;
    b?: number | undefined;
    string: any;
}): void;
export declare const f3: ({ a: , string, }: {
    a: any;
    string: any;
}) => any;
export declare function f4({ /** On the same line. */ a: , string }: {
    a: any;
    string: any;
}): void;
export declare function f5({ /** Not a property. */ a }: {
    a: string;
}): void;
