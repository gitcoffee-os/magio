import { createConfiguredWebAPIs } from './runtimeConfig';
import type { RuntimeAPIs } from '@magio/ui/lib/api/types';
import '@magio/ui/index.css';
import '@magio/ui/styles/fonts';
import '@magio/ui/styles/katex-css';
import { importWithChunkRecovery } from '@magio/ui/lib/chunkLoadRecovery';

declare global {
  interface Window {
    __MAGIO_RUNTIME_APIS__?: RuntimeAPIs;
  }
}

window.__MAGIO_RUNTIME_APIS__ = createConfiguredWebAPIs();


void importWithChunkRecovery(() => import('@magio/ui/apps/renderElectronMiniChatApp'))
  .then(({ renderElectronMiniChatApp }) => {
    renderElectronMiniChatApp(window.__MAGIO_RUNTIME_APIS__ ?? createConfiguredWebAPIs());
  });
