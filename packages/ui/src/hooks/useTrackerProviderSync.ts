
import React from 'react';

import type { TrackerAPI } from '@/lib/api/types';
import { subscribemagioEvents } from '@/lib/magioEvents';
import { refreshTrackers } from '@/stores/useTrackerAuthStore';

export const useTrackerProviderSync = (trackers: TrackerAPI | undefined): void => {
  React.useEffect(() => subscribemagioEvents((event) => {
    if (event.type !== 'tracker-providers-changed' && event.type !== 'event-stream-ready') return;
    void refreshTrackers(trackers);
  }), [trackers]);
};
