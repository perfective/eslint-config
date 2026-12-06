import { Linter } from 'eslint';
import eslintPluginN from 'eslint-plugin-n';

import { ecmaFiles, Glob } from '../../linter/glob';

export function nodeConfig(files: Glob[] = ecmaFiles): Linter.Config {
    return {
        files,
        plugins: {
            n: eslintPluginN,
        },
        rules: {
            'n/callback-return': ['error', ['callback', 'cb', 'next']],
            'n/exports-style': ['warn', 'module.exports', { allowBatchAssign: false }],
            // Conflicts with file suffixes such as .module, .component, and .mock.
            'n/file-extension-in-import': 'off',
            'n/global-require': 'error',
            'n/handle-callback-err': 'error',
            'n/hashbang': 'warn',
            'n/no-callback-literal': 'error',
            'n/no-deprecated-api': 'error',
            'n/no-exports-assign': 'error',
            // Use import-x/no-extraneous-dependencies instead.
            'n/no-extraneous-import': 'off',
            'n/no-extraneous-require': 'off',
            // Deprecated.
            'n/no-hide-core-modules': 'off',
            'n/no-missing-import': 'off',
            'n/no-missing-require': 'off',
            'n/no-mixed-requires': 'error',
            'n/no-new-require': 'error',
            'n/no-path-concat': 'error',
            'n/no-process-env': 'error',
            // Use the more flexible unicorn/no-process-exit instead.
            'n/no-process-exit': 'off',
            'n/no-restricted-import': 'error',
            'n/no-restricted-require': 'error',
            'n/no-sync': ['error', {
                allowAtRootLevel: false,
            }],
            'n/no-top-level-await': 'error',
            'n/no-unpublished-bin': 'error',
            'n/no-unpublished-import': ['error', {
                ignorePrivate: false,
            }],
            'n/no-unpublished-require': ['error', {
                allowModules: [],
                ignorePrivate: false,
                tryExtensions: ['.js', '.json', '.node'],
            }],
            'n/no-unsupported-features/es-builtins': ['error', {
                version: '>=18.0.0',
                ignores: [],
            }],
            // Does not recognize TypeScript.
            'n/no-unsupported-features/es-syntax': 'off',
            'n/no-unsupported-features/node-builtins': ['error', {
                version: '>=18.0.0',
                ignores: [],
            }],
            'n/prefer-global/buffer': ['error', 'always'],
            'n/prefer-global/console': ['error', 'always'],
            'n/prefer-global/crypto': ['error', 'always'],
            'n/prefer-global/process': ['error', 'always'],
            'n/prefer-global/text-decoder': ['error', 'always'],
            'n/prefer-global/text-encoder': ['error', 'always'],
            'n/prefer-global/timers': ['error', 'always'],
            'n/prefer-global/url': ['error', 'always'],
            'n/prefer-global/url-search-params': ['error', 'always'],
            'n/prefer-import/assert-strict': 'error',
            // Use unicorn/prefer-node-protocol instead.
            'n/prefer-node-protocol': 'off',
            // The rule reports only when the version range is within ^20.16.0 || >=22.3.0.
            // Uses the same version range as the n/no-unsupported-features/* rules.
            'n/prefer-process-get-builtin-module': ['error', {
                version: '>=18.0.0',
            }],
            'n/prefer-promises/dns': 'error',
            'n/prefer-promises/fs': 'error',
            'n/process-exit-as-throw': 'error',
            'n/require-child-process-timeout': 'error',
            // Deprecated. Use n/hashbang instead.
            'n/shebang': 'off',
        },
    };
}
