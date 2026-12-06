import module from 'node:module';

import { spawnGit } from '../git-process/index.js';

const SIMPLE_GIT_ENTRY = /\/simple-git\/dist\/index\.(?:mjs|cjs)$/;
const CHILD_PROCESS = new Set(['node:child_process', 'child_process']);
const SPAWN_THROUGH_HELPER = `data:text/javascript,${encodeURIComponent(
  "export * from 'node:child_process'; export const spawn = (...args) => globalThis.magioGitSpawn(...args);",
)}`;

globalThis.magioGitSpawn = spawnGit;

const routeSimpleGitSpawns = () => {
  if (process.versions.bun) return null;
  return module.registerHooks({
    resolve(specifier, context, nextResolve) {
      if (!CHILD_PROCESS.has(specifier) || !context.parentURL || !SIMPLE_GIT_ENTRY.test(context.parentURL)) {
        return nextResolve(specifier, context);
      }
      globalThis.magioSimpleGitRouted = true;
      return nextResolve(SPAWN_THROUGH_HELPER, context);
    },
  });
};

const hooks = routeSimpleGitSpawns();
const { simpleGit } = await import('simple-git');
hooks?.deregister();

export const simpleGitSpawnsThroughHelper = globalThis.magioSimpleGitRouted === true;

if (hooks && !simpleGitSpawnsThroughHelper) {
  console.warn('[git] simple-git was loaded before its git processes could move to the helper; git runs in the server process');
}

export { simpleGit };
