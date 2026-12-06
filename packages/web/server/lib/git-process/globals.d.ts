import type { GitProcess, GitSpawnOptions } from './index.js';

declare global {
  var magioGitSpawn: ((file: string, args: readonly string[], options?: GitSpawnOptions) => GitProcess) | undefined;
  var magioSimpleGitRouted: boolean | undefined;
}
