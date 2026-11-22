import * as path from 'path';

import { createOpenCodeTrust } from '../../web/server/lib/opencode-trust/index.js';
import { getMagioDataDir } from './magioSessionState';

export const openCodeTrust = createOpenCodeTrust({ storePath: path.join(getMagioDataDir(), 'opencode-trust.json') });
