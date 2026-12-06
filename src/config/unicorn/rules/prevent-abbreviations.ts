/**
 * Nominal type for the `replacements` option of the `unicorn/name-replacements` rule.
 */
export type UnicornPreventAbbreviationReplacements = Record<string, boolean | Record<string, boolean>>;

/**
 * Configuration options for the `unicorn/name-replacements` rule.
 *
 * @see {@link https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/name-replacements.md}
 *
 * @since v0.11.0
 */
export interface UnicornPreventAbbreviations {
    replacements: UnicornPreventAbbreviationReplacements;
    extendDefaultReplacements: boolean;
    allowList: Record<string, boolean>;
    extendDefaultAllowList: boolean;
    checkDefaultAndNamespaceImports: 'internal' | boolean;
    checkShorthandImports: 'internal' | boolean;
    checkShorthandProperties: boolean;
    checkProperties: boolean;
    checkVariables: boolean;
    checkFilenames: boolean;
    ignore: RegExp[];
}

/**
 * Creates the configuration for the `unicorn/name-replacements` rule with the given replacements and options.
 *
 * @param replacements - A list of additional replacements.
 * @param options - Additional properties to override.
 *
 * @see {@link https://github.com/sindresorhus/eslint-plugin-unicorn/blob/main/docs/rules/name-replacements.md}
 *
 * @since v0.11.0
 */
export function unicornPreventAbbreviations(
    // eslint-disable-next-line unicorn/prefer-options-parameter -- public API since v0.11.0
    replacements: UnicornPreventAbbreviationReplacements = {},
    options: Partial<Pick<UnicornPreventAbbreviations, 'checkProperties'>> = {},
): UnicornPreventAbbreviations {
    return {
        replacements: {
            arg: false,
            args: false,
            db: false,
            doc: false,
            docs: false,
            dev: false,
            env: false,
            i: false,
            j: false,
            lib: false,
            libs: false,
            param: false,
            params: false,
            ...replacements,
        },
        extendDefaultReplacements: true,
        allowList: {},
        extendDefaultAllowList: true,
        checkDefaultAndNamespaceImports: 'internal',
        checkShorthandImports: 'internal',
        checkShorthandProperties: false,
        // This rule checks properties even on external types.
        // Enable this option once the rule is fixed.
        checkProperties: false,
        checkVariables: true,
        checkFilenames: true,
        ...options,
        ignore: [
            // The unicorn/name-replacements rule considers each "e" as an abbreviation ("error" or "event"),
            // so "e2e" has to be ignored with a RegExp.
            /e2e/u,
        ],
    };
}
