import { Linter } from 'eslint';

import { describe, expect, it } from '@jest/globals';

import { linterConfig } from './linter-config';

const mockConfig: Linter.Config = {
    rules: {
        'test-rule': 'warn',
    },
};

describe(linterConfig, () => {
    it('returns the given ESLint config object', () => {
        expect(linterConfig(mockConfig)).toBe(mockConfig);
    });

    it('returns the ESLint config that a given function returns', () => {
        expect(linterConfig(() => mockConfig)).toStrictEqual({
            rules: {
                'test-rule': 'warn',
            } as Linter.RulesRecord,
        });
    });
});
