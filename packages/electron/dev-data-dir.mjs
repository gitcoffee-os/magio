import os from 'node:os';
import path from 'node:path';
import { assignInjectedEnv } from '@magio/web/server/lib/injected-env.js';

export function configureDevDataDir(env, packaged, home = os.homedir()) {
  if (packaged || env.MAGIO_DATA_DIR?.trim()) return;
  assignInjectedEnv(env, {
    MAGIO_DATA_DIR: path.join(home, '.config', 'magio-dev'),
  });
}
