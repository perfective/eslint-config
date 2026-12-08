import { describe, expect, it } from '@jest/globals';

import { importNoExtraneousDependencies } from './no-extraneous-dependencies';

describe(importNoExtraneousDependencies, () => {
    describe('when no argument is provided', () => {
        it('returns the default configuration', () => {
            expect(importNoExtraneousDependencies())
                .toStrictEqual({
                    bundledDependencies: true,
                    devDependencies: false,
                    optionalDependencies: false,
                    peerDependencies: false,
                    transitiveDependencies: {},
                    whitelist: [],
                });
        });
    });

    describe('when an argument is provided', () => {
        it('overrides the default values with the argument values', () => {
            expect(importNoExtraneousDependencies({
                peerDependencies: true,
                devDependencies: ['./*.js'],
            })).toStrictEqual({
                bundledDependencies: true,
                devDependencies: ['./*.js'],
                optionalDependencies: false,
                peerDependencies: true,
                transitiveDependencies: {},
                whitelist: [],
            });
        });
    });
});
