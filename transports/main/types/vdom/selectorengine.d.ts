export interface SelectorElement {
    readonly nodeType: number;
    readonly localName: string;
    readonly tagName: string;
    readonly id: string;
    readonly parentNode: {
        readonly nodeType: number;
    } | null;
    readonly parentElement: SelectorElement | null;
    readonly previousElementSibling: SelectorElement | null;
    readonly nextElementSibling: SelectorElement | null;
    readonly childNodes: readonly {
        readonly nodeType: number;
        readonly data?: string;
    }[];
    hasAttribute(name: string): boolean;
    getAttribute(name: string): string | null;
    hasClass(token: string): boolean;
}
export type AttrOperator = '=' | '~=' | '|=' | '^=' | '$=' | '*=';
export interface AttrSelector {
    name: string;
    operator: AttrOperator | null;
    value: string | null;
    caseInsensitive: boolean;
}
export interface NthExpr {
    a: number;
    b: number;
}
export type PseudoSelector = {
    kind: 'first-child';
} | {
    kind: 'last-child';
} | {
    kind: 'only-child';
} | {
    kind: 'first-of-type';
} | {
    kind: 'last-of-type';
} | {
    kind: 'only-of-type';
} | {
    kind: 'empty';
} | {
    kind: 'root';
} | {
    kind: 'disabled';
} | {
    kind: 'enabled';
} | {
    kind: 'checked';
} | {
    kind: 'nth-child';
    expr: NthExpr;
} | {
    kind: 'nth-last-child';
    expr: NthExpr;
} | {
    kind: 'not';
    selectors: ComplexSelector[];
} | {
    kind: 'is';
    selectors: ComplexSelector[];
} | {
    kind: 'where';
    selectors: ComplexSelector[];
} | {
    kind: 'unknown';
    name: string;
};
export interface CompoundSelector {
    universal: boolean;
    tag: string | null;
    ids: string[];
    classes: string[];
    attrs: AttrSelector[];
    pseudos: PseudoSelector[];
}
export type Combinator = ' ' | '>' | '+' | '~';
export interface ComplexSelector {
    compounds: CompoundSelector[];
    combinators: Combinator[];
}
export type Specificity = [number, number, number];
export declare function parseNthExpr(raw: string): NthExpr;
export declare function matchesNth(index1Based: number, expr: NthExpr): boolean;
export declare function parseSelectorList(selector: string): ComplexSelector[];
export declare function maxSpecificity(list: ComplexSelector[]): Specificity;
export declare function complexSpecificity(selector: ComplexSelector): Specificity;
export declare function computeSpecificity(selector: string): Specificity;
export declare function matchCompound(el: SelectorElement, compound: CompoundSelector): boolean;
export declare function matchesComplex(el: SelectorElement, selector: ComplexSelector): boolean;
export declare function matchesParsedList(el: SelectorElement, selectors: ComplexSelector[]): boolean;
export declare function matchesSelector(el: SelectorElement, selector: string): boolean;
