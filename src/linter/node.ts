import { createRequire } from 'node:module';
import { join } from 'node:path';

const nodeRequire = createRequire(join(process.cwd(), 'package.json'));

/**
 * Returns true if a given `module` can be resolved in node_modules.
 *
 * The package.json does not have to list the module directly.
 * The function returns true
 * when the module is installed as a dependency of another dependency and Node.js can load it.
 *
 * @protected
 */
export function hasNodeModule(module: string): boolean {
    try {
        return Boolean(nodeRequire.resolve(module));
    }
    catch {
        return false;
    }
}
