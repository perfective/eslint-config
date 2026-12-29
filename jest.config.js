import { config } from '@perfective/build/jest';

/**
 * Runs Jest with native ES modules,
 * as some ESLint plugins are published only as ES modules and cannot be loaded in the CommonJS mode.
 *
 * Requires the `--experimental-vm-modules` Node.js option (see the `test` scripts).
 */
const jestConfig = {
    ...config,
    // Jest resolves the `module-sync` export of `minimatch` v11.0.22 and later to its ES module build,
    // and fails on a `require()` cycle that Node.js does not report.
    moduleNameMapper: {
        '^minimatch$': '<rootDir>/../node_modules/minimatch/dist/commonjs/index.min.js',
    },
    extensionsToTreatAsEsm: ['.ts'],
    transform: {
        '^.+\\.tsx?$': [
            'ts-jest',
            {
                tsconfig: './tsconfig.jest.json',
                useESM: true,
            },
        ],
    },
};

export default jestConfig;
