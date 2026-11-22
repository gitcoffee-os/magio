import { expect, test } from 'bun:test';
import path from 'node:path';
import { configureDevDataDir } from './dev-data-dir.mjs';

test('unpackaged desktop defaults to separate data and records the injected value', () => {
  const env = {};
  configureDevDataDir(env, false, '/home/test');
  expect(env.MAGIO_DATA_DIR).toBe(path.join('/home/test', '.config', 'magio-dev'));
  expect(env.MAGIO_INJECTED_ENV).toBe('MAGIO_DATA_DIR');
});

test('explicit paths and packaged desktop keep their existing data location', () => {
  const explicit = { MAGIO_DATA_DIR: '/custom' };
  configureDevDataDir(explicit, false, '/home/test');
  expect(explicit).toEqual({ MAGIO_DATA_DIR: '/custom' });
  const packaged = {};
  configureDevDataDir(packaged, true, '/home/test');
  expect(packaged).toEqual({});
});
