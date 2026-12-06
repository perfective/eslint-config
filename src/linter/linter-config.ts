import { Linter } from 'eslint';

/**
 * An ESLint flat config or a function that returns one.
 *
 * @since v0.31.0
 */
export type LinterConfig = Linter.Config | (() => Linter.Config);

/**
 * Returns an ESLint flat config, or calls a function that returns one.
 *
 * @since v0.31.0
 */
export function linterConfig(config: LinterConfig): Linter.Config {
    if (typeof config === 'function') {
        return config();
    }
    return config;
}
