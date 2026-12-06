import { Linter } from 'eslint';

import eslintPluginStylistic from '@stylistic/eslint-plugin';

import { ecmaFiles, Glob } from '../../linter/glob';

export function stylisticConfig(files: Glob[] = ecmaFiles): Linter.Config {
    return {
        files,
        plugins: {
            '@stylistic': eslintPluginStylistic,
        },
        rules: {
            // Deprecated since v6.0.0. Use `@stylistic/list-style`.
            '@stylistic/array-bracket-newline': 'off',
            // Deprecated since v6.0.0. Use `@stylistic/list-style`.
            '@stylistic/array-bracket-spacing': 'off',
            // Deprecated since v6.0.0. Use `@stylistic/list-style`.
            '@stylistic/array-element-newline': 'off',
            '@stylistic/arrow-parens': ['warn', 'as-needed'],
            '@stylistic/arrow-spacing': ['warn', {
                before: true,
                after: true,
            }],
            '@stylistic/block-spacing': ['warn', 'always'],
            '@stylistic/brace-style': ['warn', 'stroustrup', {
                allowSingleLine: false,
            }],
            '@stylistic/comma-dangle': ['warn', {
                arrays: 'always-multiline',
                enums: 'always-multiline',
                exports: 'always-multiline',
                functions: 'always-multiline',
                generics: 'always-multiline',
                imports: 'always-multiline',
                objects: 'always-multiline',
                tuples: 'always-multiline',
            }],
            '@stylistic/comma-spacing': ['warn', {
                before: false,
                after: true,
            }],

            '@stylistic/comma-style': ['warn', 'last'],
            '@stylistic/computed-property-spacing': ['warn', 'never'],
            '@stylistic/curly-newline': ['warn', {
                minElements: 1,
            }],
            '@stylistic/dot-location': ['warn', 'property'],
            '@stylistic/eol-last': ['warn', 'always'],
            // Deprecated since v6.0.0. Use `@stylistic/list-style`.
            '@stylistic/function-call-argument-newline': 'off',
            '@stylistic/function-call-spacing': ['warn', 'never'],
            // Deprecated since v6.0.0. Use `@stylistic/list-style`.
            '@stylistic/function-paren-newline': 'off',
            '@stylistic/generator-star-spacing': ['warn', {
                before: true,
                after: false,
            }],
            '@stylistic/implicit-arrow-linebreak': ['warn', 'beside'],
            '@stylistic/indent': ['warn', 4, {
                // TODO: Research more options using https://astexplorer.net
                // eslint-disable-next-line @typescript-eslint/naming-convention -- option name
                SwitchCase: 1,
                ignoredNodes: [

                    /**
                     * @workaround https://github.com/typescript-eslint/typescript-eslint/issues/455#issuecomment-580636221
                     */
                    'TSTypeParameterInstantiation',
                ],
                jsx: 4,
            }],
            '@stylistic/indent-binary-ops': ['warn', 4],
            '@stylistic/jsx-child-element-spacing': 'error',
            '@stylistic/jsx-closing-bracket-location': ['warn', {
                selfClosing: 'after-props',
                nonEmpty: 'after-props',
            }],
            '@stylistic/jsx-closing-tag-location': ['warn', 'tag-aligned'],
            // See the react/jsx-no-comment-textnodes and react/jsx-no-literals rules.
            '@stylistic/jsx-curly-brace-presence': ['warn', {
                props: 'never',
                children: 'always',
                propElementValues: 'always',
            }],
            '@stylistic/jsx-curly-newline': ['warn', 'never'],
            '@stylistic/jsx-curly-spacing': ['warn', {
                when: 'never',
                attributes: {
                    allowMultiline: false,
                },
                children: {
                    allowMultiline: false,
                },
            }],
            '@stylistic/jsx-equals-spacing': ['warn', 'never'],
            '@stylistic/jsx-first-prop-new-line': ['warn', 'multiline-multiprop'],
            '@stylistic/jsx-function-call-newline': ['warn', 'multiline'],
            '@stylistic/jsx-indent-props': ['warn', {
                indentMode: 1,
                ignoreTernaryOperator: false,
            }],
            '@stylistic/jsx-max-props-per-line': ['warn', {
                maximum: 1,
                when: 'always',
            }],
            '@stylistic/jsx-newline': 'off',
            '@stylistic/jsx-one-expression-per-line': ['warn', {
                allow: 'single-child',
            }],
            '@stylistic/jsx-pascal-case': ['error', {
                allowAllCaps: false,
                allowLeadingUnderscore: false,
                allowNamespace: false,
                ignore: [],
            }],
            // TODO: Enable once the rule is not experimental.
            '@stylistic/exp-jsx-props-style': 'off',
            '@stylistic/jsx-quotes': ['warn', 'prefer-double'],
            '@stylistic/jsx-self-closing-comp': ['warn', {
                component: true,
                html: true,
            }],
            '@stylistic/jsx-shorthand-boolean': 'warn',
            '@stylistic/jsx-shorthand-fragment': 'warn',
            '@stylistic/jsx-tag-spacing': ['warn', {
                closingSlash: 'never',
                beforeSelfClosing: 'always',
                afterOpening: 'never',
                beforeClosing: 'never',
            }],
            '@stylistic/jsx-wrap-multilines': ['warn', {
                declaration: 'parens-new-line',
                assignment: 'parens-new-line',
                return: 'parens-new-line',
                arrow: 'parens-new-line',
                condition: 'parens-new-line',
                logical: 'parens-new-line',
                prop: 'parens-new-line',
            }],
            '@stylistic/key-spacing': ['warn', {
                beforeColon: false,
                afterColon: true,
                mode: 'strict',
            }],
            '@stylistic/keyword-spacing': ['warn', {
                before: true,
                after: true,
            }],
            '@stylistic/line-comment-position': ['error', {
                position: 'above',
                ignorePattern: '^ == .+',
            }],
            '@stylistic/linebreak-style': ['warn', 'unix'],
            '@stylistic/lines-around-comment': ['warn', {
                beforeBlockComment: true,
                afterBlockComment: false,
                beforeLineComment: false,
                afterLineComment: false,
                allowBlockStart: false,
                allowBlockEnd: false,
                allowObjectStart: false,
                allowObjectEnd: false,
                allowArrayStart: false,
                allowArrayEnd: false,
                // There is no reason to have an empty first line at the start of a class declaration
                // when the first line opens a JSDoc block.
                // Keeping an empty line before the JSDoc conflicts with the `padded-blocks` rule.
                allowClassStart: true,
                allowClassEnd: false,
                // TODO: Enable the next line.
                //  afterHashbangComment: true,
                // TypeScript ESLint
                allowInterfaceStart: true,
                allowInterfaceEnd: true,
                allowTypeStart: true,
                allowTypeEnd: true,
            }],
            '@stylistic/lines-between-class-members': ['warn', 'always', {
                exceptAfterSingleLine: true,
                exceptAfterOverload: true,
            }],
            '@stylistic/list-style': ['warn', {
                empty: 'never',
                singleLine: {
                    spacing: 'never',
                    // In some cases, such as object spread or "re-structuring",
                    // having all items on the same line is more readable
                    // (for example, it shows the whole object in search or grep results).
                    // The default is unlimited (Infinity), which the integer option schema does not accept.
                    maxItems: Number.MAX_SAFE_INTEGER,
                },
                multiLine: {
                    minItems: 0,
                },
                overrides: {
                    '{}': {
                        singleLine: {
                            spacing: 'always',
                        },
                    },
                },
            }],
            '@stylistic/max-len': ['error', {
                code: 120,
                tabWidth: 4,
                ignoreRegExpLiterals: true,
                ignoreUrls: true,
            }],
            '@stylistic/max-statements-per-line': ['warn', {
                max: 1,
                ignoredNodes: [],
            }],
            '@stylistic/member-delimiter-style': ['warn', {
                multiline: {
                    delimiter: 'semi',
                    requireLast: true,
                },
                singleline: {
                    delimiter: 'semi',
                    requireLast: true,
                },
                multilineDetection: 'brackets',
            }],
            '@stylistic/multiline-comment-style': ['warn', 'separate-lines', {
                // eslint-disable-next-line @typescript-eslint/naming-convention -- external rule name
                checkJSDoc: false,
            }],
            '@stylistic/multiline-ternary': ['warn', 'always-multiline'],
            '@stylistic/new-parens': 'warn',
            // As long as the line is under the length limit, any number of calls is fine.
            // The real challenge is to enforce a new line in custom situations, such as before ".pipe()" or ".then()".
            // This is especially a problem in TypeScript, where indentation does not always work correctly (yet).
            '@stylistic/newline-per-chained-call': ['off', {
                ignoreChainWithDepth: 3,
            }],
            '@stylistic/no-confusing-arrow': ['warn', {
                allowParens: true,
                onlyOneSimpleParam: false,
            }],
            '@stylistic/no-extra-parens': ['warn', 'all', {
                // eslint-disable-next-line @typescript-eslint/naming-convention -- external property
                ignoreJSX: 'all',
                // Nested binary expressions can be hard to break down into named functions.
                nestedBinaryExpressions: false,
                nestedConditionalExpressions: false,
                ternaryOperandBinaryExpressions: false,
                ignoredNodes: [
                    // Replaces the deprecated "enforceForArrowConditionals: false" option.
                    'ArrowFunctionExpression[body.type=ConditionalExpression]',
                    // Parentheses around complex spread arguments are required by unicorn/require-spread-parentheses.
                    'SpreadElement',
                ],
            }],
            '@stylistic/no-extra-semi': 'warn',
            '@stylistic/no-floating-decimal': 'warn',
            '@stylistic/no-mixed-operators': ['error', {
                groups: [
                    ['+', '-'],
                    ['*', '/', '%', '**'],
                    ['&', '|', '^', '~', '<<', '>>', '>>>'],
                    ['==', '!=', '===', '!==', '>', '>=', '<', '<='],
                    ['&&', '||', '?:', '??'],
                    ['in', 'instanceof'],
                ],
                allowSamePrecedence: true,
            }],
            '@stylistic/no-mixed-spaces-and-tabs': 'error',
            '@stylistic/no-multi-spaces': ['warn', {
                exceptions: {},
                // eslint-disable-next-line @typescript-eslint/naming-convention -- option name
                ignoreEOLComments: false,
                includeTabs: true,
            }],
            '@stylistic/no-multiple-empty-lines': ['warn', {
                max: 1,
                // eslint-disable-next-line @typescript-eslint/naming-convention -- option name
                maxEOF: 0,
                // eslint-disable-next-line @typescript-eslint/naming-convention -- option name
                maxBOF: 0,
            }],
            '@stylistic/no-tabs': 'error',
            '@stylistic/no-trailing-spaces': 'warn',
            '@stylistic/no-whitespace-before-property': 'warn',
            '@stylistic/nonblock-statement-body-position': ['warn', 'below'],
            // Deprecated since v6.0.0. Use `@stylistic/list-style`.
            '@stylistic/object-curly-newline': 'off',
            // Deprecated since v6.0.0. Use `@stylistic/list-style`.
            '@stylistic/object-curly-spacing': 'off',
            // Deprecated since v6.0.0. Use `@stylistic/list-style`.
            '@stylistic/object-property-newline': 'off',
            '@stylistic/one-var-declaration-per-line': ['warn', 'always'],
            '@stylistic/operator-linebreak': ['warn', 'before', {
                overrides: {
                    '=': 'none',
                    '==': 'none',
                    '!=': 'none',
                    '>=': 'none',
                    '<=': 'none',
                    '===': 'none',
                    '+=': 'none',
                },
            }],
            '@stylistic/padded-blocks': ['warn', 'never'],
            '@stylistic/padding-line-between-statements': 'off',
            '@stylistic/quote-props': ['warn', 'consistent-as-needed'],
            '@stylistic/quotes': ['warn', 'single', {
                avoidEscape: true,
                allowTemplateLiterals: 'always',
                ignoreStringLiterals: false,
            }],
            '@stylistic/rest-spread-spacing': ['warn', 'never'],
            '@stylistic/semi': ['warn', 'always'],
            '@stylistic/semi-spacing': ['warn', {
                before: false,
                after: true,
            }],
            '@stylistic/semi-style': ['warn', 'last'],
            '@stylistic/space-before-blocks': ['warn', 'always'],
            '@stylistic/space-before-function-paren': ['warn', {
                anonymous: 'always',
                named: 'never',
                asyncArrow: 'always',
            }],
            '@stylistic/space-in-parens': ['warn', 'never'],
            '@stylistic/space-infix-ops': ['warn', {
                int32Hint: false,
                ignoreOperators: [],
                ignoreTypes: false,
            }],
            '@stylistic/space-unary-ops': ['warn', {
                words: true,
                nonwords: false,
            }],
            '@stylistic/spaced-comment': ['warn', 'always', {
                line: {
                    // For compatibility with "@typescript-eslint/triple-slash-reference".
                    markers: ['/ <reference'],
                },
            }],
            '@stylistic/switch-colon-spacing': ['warn', {
                after: true,
                before: false,
            }],
            '@stylistic/template-curly-spacing': ['warn', 'never'],
            '@stylistic/template-tag-spacing': ['warn', 'never'],
            '@stylistic/type-annotation-spacing': ['warn', {
                before: false,
                after: true,
                overrides: {
                    questionMark: {
                        before: false,
                        after: false,
                    },
                },
            }],
            '@stylistic/type-generic-spacing': ['warn', {
                before: false,
                after: false,
            }],
            '@stylistic/type-named-tuple-spacing': 'warn',
            '@stylistic/wrap-iife': ['warn', 'outside'],
            '@stylistic/wrap-regex': 'warn',
            '@stylistic/yield-star-spacing': ['warn', {
                before: true,
                after: false,
            }],
        },
    };
}
