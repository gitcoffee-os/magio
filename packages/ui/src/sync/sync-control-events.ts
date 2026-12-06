import { type SyncEvent } from "@/lib/opencode/events"
import type { ControlStreamSyncEvent } from "@/lib/magioEvents"
import { applyWaitingPageEvent } from "./global-blocking-requests"
import { applySessionAssistEvent } from "./pending-session-assists"
import { runGroupOf, useWorkflowRunsStore } from "@/lib/workflows/store"
import { resolveCachedSessionDirectory } from "./event-routing-index"
import { notifyWaitingPage } from "./sync-request-notifications"

type ControlStreamOnlyEvent = Exclude<ControlStreamSyncEvent, { type: "session.patched" }>

export const isControlStreamOnlyEvent = (payload: SyncEvent): payload is ControlStreamOnlyEvent => (
  payload.type === "magio.page-waiting"
  || payload.type === "magio.page-settled"
  || payload.type === "magio.session-assist"
  || payload.type === "magio.workflow-run"
  || payload.type === "magio.workflow-run-removed"
)

export const applyControlStreamOnlyEvent = (payload: ControlStreamOnlyEvent): void => {
  switch (payload.type) {
    case "magio.page-waiting":
    case "magio.page-settled":
      applyWaitingPageEvent(payload, resolveCachedSessionDirectory)
      if (payload.type === "magio.page-waiting") notifyWaitingPage(payload)
      return
    case "magio.session-assist":
      applySessionAssistEvent(payload.properties, resolveCachedSessionDirectory)
      return
    case "magio.workflow-run":
      useWorkflowRunsStore.getState().apply(payload.properties.run)
      return
    case "magio.workflow-run-removed":
      useWorkflowRunsStore.getState().remove(runGroupOf(payload.properties), payload.properties.runId)
      return
  }
}
