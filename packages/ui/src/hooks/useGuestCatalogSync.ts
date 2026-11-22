
import React from 'react';

import { loadGuestCatalog, reloadGuestCatalog } from '@/lib/guests/load-catalog';
import { subscribemagioEvents } from '@/lib/magioEvents';

export const useGuestCatalogSync = (): void => {
  React.useEffect(() => subscribemagioEvents((event) => {
    if (event.type === 'guests-changed') void reloadGuestCatalog();
    else if (event.type === 'event-stream-ready') void loadGuestCatalog();
  }), []);
};
