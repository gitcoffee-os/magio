import React from 'react';

import { subscribemagioEvents } from '@/lib/magioEvents';
import { useQuotaStore } from '@/stores/useQuotaStore';

export const useQuotaProviderSync = (): void => {
  React.useEffect(() => subscribemagioEvents((event) => {
    if (event.type === 'quota-credentials-changed' || event.type === 'event-stream-ready') {
      void useQuotaStore.getState().reconcileClaudeSelection({ changed: event.type === 'quota-credentials-changed' });
    }
    if (event.type !== 'quota-providers-changed' && event.type !== 'event-stream-ready') return;
    void useQuotaStore.getState().loadExtensionProviders();
  }), []);
};
