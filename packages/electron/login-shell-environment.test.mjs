import { expect, test } from 'bun:test';

import { applyLoginShellEnvironment } from './login-shell-environment.mjs';

test('the login shell fills variables the process lacks and never overrides its own', () => {
  const env = { MAGIO_DATA_DIR: '/profile/data', PATH: '/usr/bin:/bin' };
  applyLoginShellEnvironment(env, { MAGIO_ENTERPRISE_MODE: '1', MAGIO_DATA_DIR: '/shell/data', PATH: '/opt/tools/bin:/usr/bin', ARGV0: 'zsh' }, { platform: 'darwin', homeDir: '/Users/me' });
  expect(env.MAGIO_ENTERPRISE_MODE).toBe('1');
  expect(env.MAGIO_DATA_DIR).toBe('/profile/data');
  expect(env.ARGV0).toBe(undefined);
  expect(env.PATH.split(':')).toContain('/opt/tools/bin');
  applyLoginShellEnvironment(env, null);
  expect(env.MAGIO_DATA_DIR).toBe('/profile/data');
});
