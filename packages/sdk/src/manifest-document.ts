import { z } from 'zod';

import type { JsonValue } from './contract.ts';
import { hostMeetsMagioEngine, magioEngineMinimum } from './host-version.ts';

const packageEnvelopeSchema = z.union([
  z.object({ magio: z.null() }),
  z.object({ magio: z.object({}).passthrough() }),
]);

const manifestEngineSchema = z.object({ engines: z.object({ magio: z.string() }) });

export type HostTooOld = { ok: false; code: 'host-too-old'; required: string };

export const inspectManifestDocument = (document: JsonValue, hostVersion: string | undefined): { ok: true; isPackage: boolean } | HostTooOld => {
  const envelope = packageEnvelopeSchema.safeParse(document);
  if (hostVersion !== undefined) {
    const engine = manifestEngineSchema.safeParse(envelope.success ? envelope.data.magio : document);
    const required = engine.success ? magioEngineMinimum(engine.data.engines.magio) : null;
    if (required && !hostMeetsMagioEngine(hostVersion, required)) {
      return { ok: false, code: 'host-too-old', required };
    }
  }
  return { ok: true, isPackage: envelope.success };
};
