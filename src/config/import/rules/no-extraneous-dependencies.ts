import { Glob } from '../../../linter/glob';

/**
 * Configuration options for the `import-x/no-extraneous-dependencies` rule.
 *
 * @since v0.13.0
 */
export interface ImportNoExtraneousDependencies {
    devDependencies: boolean | Glob[];
    optionalDependencies: boolean | Glob[];
    peerDependencies: boolean | Glob[];
    bundledDependencies: boolean | Glob[];
    packageDir?: string;
    whitelist: string[];
    transitiveDependencies: Record<string, string[]>;
}

/**
 * Returns the configuration for the `import-x/no-extraneous-dependencies` rule.
 *
 * @param overrides - Option values that replace the defaults.
 *
 * @since v0.13.0
 */
export function importNoExtraneousDependencies(
    overrides: Partial<ImportNoExtraneousDependencies> = {},
): ImportNoExtraneousDependencies {
    return {
        bundledDependencies: true,
        devDependencies: false,
        optionalDependencies: false,
        peerDependencies: false,
        transitiveDependencies: {},
        whitelist: [],
        ...overrides,
    };
}
