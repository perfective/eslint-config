import { Linter } from 'eslint';

export const eslintSuggestionsRules: Linter.RulesRecord = {
    'accessor-pairs': 'error',
    // The "never" setting is great to prevent nested callbacks,
    // but other rules can address them.
    // At the same time, this rule does not handle higher-order functions,
    // where the whole body of the function is in the arrow function.
    // Test files have the same problem, and this rule is always disabled in them.
    'arrow-body-style': ['warn', 'as-needed'],
    'block-scoped-var': 'error',
    // See @typescript-eslint/naming-convention.
    'camelcase': 'off',
    'capitalized-comments': ['warn', 'always', {
        ignorePattern: 'eslint|tslint',
        ignoreConsecutiveComments: true,
    }],
    'class-methods-use-this': 'off',
    'complexity': ['error', 3],
    'consistent-return': 'error',
    'consistent-this': ['error', 'self'],
    'curly': ['warn', 'all'],
    'default-case': 'error',
    'default-case-last': 'error',
    'default-param-last': 'error',
    'dot-notation': ['warn', {
        allowKeywords: true,
    }],
    'eqeqeq': ['warn', 'always'],
    'func-name-matching': ['error', 'always'],
    'func-names': ['error', 'always'],
    'func-style': ['error', 'declaration'],
    'grouped-accessor-pairs': ['error', 'setBeforeGet'],
    'guard-for-in': 'error',
    'id-denylist': ['error', 'arr', 'ctx', 'el', 'elem', 'err', 'ind', 'ptr'],
    'id-length': 'off',
    'id-match': 'off',
    'init-declarations': ['error', 'always'],
    'logical-assignment-operators': ['warn', 'always', {
        enforceForIfStatements: true,
    }],
    'max-classes-per-file': ['error', 1],
    'max-depth': ['error', 4],
    // Business objects can have many properties and, even with basic logic, have many lines of code.
    'max-lines': 'off',
    'max-lines-per-function': 'off',
    'max-nested-callbacks': ['error', {
        max: 2,
        checkConstructorCallCallbacks: true,
    }],
    // This rule does not separate functions and constructors.
    // Constructors can declare properties
    // and receive injected dependencies,
    // so their parameter count cannot be limited.
    'max-params': ['off', {
        max: 3,
        countThis: 'always',
    }],
    // The complexity check is enough, and test files override this rule anyway.
    'max-statements': ['off', {
        max: 10,
    }],
    // Deprecated. Use https://eslint.style/rules/js/multiline-comment-style.
    'multiline-comment-style': 'off',
    'new-cap': ['error', {
        newIsCap: true,
        capIsNew: true,
        properties: true,
    }],
    'no-alert': 'error',
    'no-array-constructor': 'warn',
    'no-bitwise': 'error',
    'no-caller': 'error',
    'no-case-declarations': 'error',
    // Deprecated. Use https://eslint.style/rules/js/no-confusing-arrow.
    'no-confusing-arrow': 'off',
    'no-console': 'error',
    'no-continue': 'error',
    'no-delete-var': 'error',
    'no-div-regex': 'warn',
    'no-else-return': ['warn', {
        allowElseIf: false,
    }],
    'no-empty': 'error',
    'no-empty-function': 'error',
    'no-empty-static-block': 'error',
    'no-eq-null': 'error',
    'no-eval': 'error',
    'no-extend-native': 'error',
    'no-extra-bind': 'warn',
    'no-extra-boolean-cast': ['warn', {
        enforceForInnerExpressions: true,
    }],
    'no-extra-label': 'warn',
    // Deprecated. Use https://eslint.style/rules/js/no-extra-semi.
    'no-extra-semi': 'off',
    // Deprecated. Use https://eslint.style/rules/js/no-floating-decimal.
    'no-floating-decimal': 'off',
    'no-global-assign': 'error',
    'no-implicit-coercion': 'warn',
    'no-implicit-globals': 'error',
    'no-implied-eval': 'error',
    'no-inline-comments': ['error', {
        ignorePattern: '^ == .+',
    }],
    'no-invalid-this': 'error',
    'no-iterator': 'error',
    'no-label-var': 'error',
    'no-labels': 'error',
    'no-lone-blocks': 'error',
    'no-lonely-if': 'warn',
    'no-loop-func': 'error',
    'no-magic-numbers': 'off',
    // Deprecated. Use https://eslint.style/rules/js/no-mixed-operators.
    'no-mixed-operators': 'off',
    'no-multi-assign': 'error',
    'no-multi-str': 'error',
    'no-negated-condition': 'off',
    'no-nested-ternary': 'error',
    'no-new': 'error',
    'no-new-func': 'error',
    // Deprecated since ESLint v8.50.0.
    'no-new-object': 'off',
    'no-new-wrappers': 'error',
    'no-nonoctal-decimal-escape': 'error',
    'no-object-constructor': 'error',
    'no-octal': 'error',
    'no-octal-escape': 'error',
    'no-param-reassign': 'error',
    // Using i++ in for() loops is a classic pattern.
    // Instead of disallowing it, disallow loops and use filter/map/reduce.
    'no-plusplus': ['error', { allowForLoopAfterthoughts: true }],
    'no-proto': 'error',
    'no-redeclare': 'error',
    'no-regex-spaces': 'warn',
    'no-restricted-exports': 'off',
    'no-restricted-globals': 'error',
    'no-restricted-imports': ['error', {
        paths: [],
        patterns: [],
    }],
    'no-restricted-properties': 'error',
    'no-restricted-syntax': ['error', 'ForInStatement'],
    'no-return-assign': 'error',
    // Deprecated since v8.46.0.
    'no-return-await': 'off',
    'no-script-url': 'error',
    'no-sequences': ['error', {
        allowInParentheses: false,
    }],
    'no-shadow': 'off',
    'no-shadow-restricted-names': ['error', {
        reportGlobalThis: true,
    }],
    'no-ternary': 'off',
    'no-throw-literal': 'error',
    'no-undef-init': 'warn',
    'no-undefined': 'off',
    'no-underscore-dangle': ['error', {
        allowAfterSuper: false,
        // Allow an underscore in a private property name that has a public method without it.
        allowAfterThis: true,
        allowAfterThisConstructor: false,
        // Allow an underscore prefix for unused parameters.
        allowFunctionParams: true,
        // Only private properties should use underscore.
        // Public and protected properties should be accessed through an accessor method.
        enforceInMethodNames: true,
        // Disallow dangling underscores in ES2022 class field names.
        enforceInClassFields: true,
    }],
    'no-unneeded-ternary': 'warn',
    'no-unused-expressions': 'error',
    'no-unused-labels': 'warn',
    'no-useless-call': 'error',
    'no-useless-catch': 'error',
    'no-useless-computed-key': 'warn',
    'no-useless-concat': 'error',
    'no-useless-constructor': 'error',
    'no-useless-escape': 'error',
    'no-useless-rename': 'warn',
    'no-useless-return': 'warn',
    'no-var': 'warn',
    'no-void': 'error',
    'no-warning-comments': 'off',
    'no-with': 'error',
    'object-shorthand': ['warn', 'always'],
    'one-var': ['warn', 'never'],
    // Deprecated. Use https://eslint.style/rules/js/one-var-declaration-per-line.
    'one-var-declaration-per-line': 'off',
    'operator-assignment': ['warn', 'always'],
    'prefer-arrow-callback': 'warn',
    'prefer-const': 'warn',
    'prefer-destructuring': 'off',
    'prefer-exponentiation-operator': 'warn',
    // Requires ECMAScript 2018.
    'prefer-named-capture-group': 'off',
    'prefer-numeric-literals': 'warn',
    // Requires ECMAScript 2022.
    'prefer-object-has-own': 'off',
    'prefer-object-spread': 'warn',
    'prefer-promise-reject-errors': 'error',
    'prefer-regex-literals': 'off',
    'prefer-rest-params': 'error',
    'prefer-spread': 'error',
    'prefer-template': 'warn',
    // Requires ECMAScript 2022 and does not work with the @perfective/common/error functions and exceptions.
    'preserve-caught-error': ['off', {
        requireCatchParameter: true,
        errorClassNames: [],
    }],
    // Deprecated. Use https://eslint.style/rules/js/quote-props.
    'quote-props': 'off',
    'radix': 'error',
    'require-await': 'error',
    'require-unicode-regexp': 'error',
    'require-yield': 'error',
    'sort-imports': 'off',
    'sort-keys': 'off',
    'sort-vars': 'off',
    // Deprecated. Use https://eslint.style/rules/js/spaced-comment.
    'spaced-comment': 'off',
    'strict': 'warn',
    'symbol-description': 'error',
    'vars-on-top': 'error',
    'yoda': ['warn', 'never'],
};
