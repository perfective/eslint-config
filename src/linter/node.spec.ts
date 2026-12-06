import { describe, expect, it } from '@jest/globals';

import { hasNodeModule } from './node';

describe(hasNodeModule, () => {
    describe('when the module is installed in node_modules', () => {
        it('returns true', () => {
            expect(hasNodeModule('typescript')).toBe(true);
            expect(hasNodeModule('jest')).toBe(true);
        });
    });

    describe('when the module is not installed in node_modules', () => {
        it('returns false', () => {
            expect(hasNodeModule('javascript')).toBe(false);
        });
    });
});
