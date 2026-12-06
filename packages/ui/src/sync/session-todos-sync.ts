import { isVSCodeRuntime } from '@/lib/desktop';
import { subscribemagioEvents } from '@/lib/magioEvents';
import { getRuntimeKey } from '@/lib/runtime-switch';
import { useSessionTodosStore } from '@/stores/useSessionTodosStore';

export const subscribeSessionTodosSync = (runtimeKey: string): (() => void) => {
  const store = useSessionTodosStore.getState();
  store.reset();
  if (isVSCodeRuntime()) return () => undefined;

  const isCurrent = () => runtimeKey === getRuntimeKey();
  return subscribemagioEvents((event) => {
    if (!isCurrent()) return;
    if (event.type === 'event-stream-ready') {
      store.refresh(null, isCurrent);
    } else if (event.type === 'session-todos') {
      store.applyEvent(event.event, isCurrent);
    }
  });
};
