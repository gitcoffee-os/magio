import type { Session } from '@/lib/opencode/model';
import { getSessionMetadata, type SessionMetadataRecord } from '@/lib/sessionReviewMetadata';

type BtwMetadata = {
  kind?: string;
  originalSessionID?: string;
  btwSessionID?: string;
  btwBoundaryMessageID?: string;
  btwPromoted?: boolean;
};

const getMagioMetadata = (metadata: SessionMetadataRecord): BtwMetadata => {
  const value = metadata.magio;
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  // SAFETY: session metadata is persisted, externally writable data; this is
  // its parsing boundary. `BtwMetadata` only declares optional fields and
  // every reader re-validates the field it consumes in `nonEmpty`.
  return value as BtwMetadata;
};

const nonEmpty = (value: string | undefined): string | null =>
  typeof value === 'string' && value.trim().length > 0 ? value : null;

export const getBtwSessionID = (session: Session | null | undefined): string | null =>
  nonEmpty(getMagioMetadata(getSessionMetadata(session)).btwSessionID);

export const wasPromotedBtwSession = (session: Session | null | undefined): boolean =>
  getMagioMetadata(getSessionMetadata(session)).btwPromoted === true;

export const isBtwSession = (session: Session | null | undefined): boolean =>
  getMagioMetadata(getSessionMetadata(session)).kind === 'btw'
  && Boolean(getBtwOriginalSessionID(session));

export const getBtwOriginalSessionID = (session: Session | null | undefined): string | null => {
  const magio = getMagioMetadata(getSessionMetadata(session));
  return magio.kind === 'btw' ? nonEmpty(magio.originalSessionID) : null;
};

export const getBtwBoundaryMessageID = (session: Session | null | undefined): string | null => {
  const magio = getMagioMetadata(getSessionMetadata(session));
  return magio.kind === 'btw' ? nonEmpty(magio.btwBoundaryMessageID) : null;
};

export const withBtwSessionLink = (
  metadata: SessionMetadataRecord,
  btwSessionID: string,
): SessionMetadataRecord => ({
  ...metadata,
  magio: {
    ...getMagioMetadata(metadata),
    btwSessionID,
  },
});

export const withBtwSessionMarker = (
  metadata: SessionMetadataRecord,
  originalSessionID: string,
  boundaryMessageID: string | null,
): SessionMetadataRecord => {
  const magio: BtwMetadata = { kind: 'btw', originalSessionID };
  if (boundaryMessageID) magio.btwBoundaryMessageID = boundaryMessageID;
  return { ...metadata, magio };
};

export const withoutBtwSessionMarker = (metadata: SessionMetadataRecord): SessionMetadataRecord => {
  const magio = getMagioMetadata(metadata);
  if (magio.kind !== 'btw') return metadata;
  const rest: BtwMetadata = { ...magio };
  delete rest.kind;
  delete rest.originalSessionID;
  delete rest.btwBoundaryMessageID;
  rest.btwPromoted = true;
  return { ...metadata, magio: rest };
};

export const withoutBtwSessionLink = (
  metadata: SessionMetadataRecord,
  btwSessionID: string,
): SessionMetadataRecord => {
  const magio = getMagioMetadata(metadata);
  if (magio.btwSessionID !== btwSessionID) return metadata;
  const rest: BtwMetadata = { ...magio };
  delete rest.btwSessionID;
  const next: SessionMetadataRecord = { ...metadata };
  if (Object.keys(rest).length > 0) {
    next.magio = rest;
  } else {
    delete next.magio;
  }
  return next;
};
