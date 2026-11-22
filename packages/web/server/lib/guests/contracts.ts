import type { AttachMode, GuestCapability, MagioManifest, PublicSocketBinding } from '@magio/sdk';
import type { GitOrigin } from './persist.js';

export type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };
export type JsonObject = { [key: string]: JsonValue };

export type GuestPackage = Partial<Omit<MagioManifest['contributes'], 'panel' | 'background' | 'page' | 'attach' | 'statusSection'>> & {
  id: string;
  name: string;
  icon: string;
  packageRoot: string;
  entry?: string;
  entryDock?: NonNullable<MagioManifest['contributes']['panel']['dock']>;
  entrySize?: number;
  entryMobile?: true;
  backgroundEntry?: string;
  version?: string;
  engines?: MagioManifest['engines'];
  attach?: AttachMode;
  attachEntry?: string;
  pageEntry?: string;
  pageTitle?: string;
  pageMobile?: true;
  statusEntry?: string;
  statusSource?: { path: string; interval: number };
  statusTitle?: string;
  statusHeight?: number;
  statusDefaultExpanded?: boolean;
  statusRequiresProject?: boolean;
};

export type GuestRecord = GuestPackage & {
  source?: string;
  path?: string | null;
  enabled?: boolean;
  capabilityGrants?: GuestCapability[];
  gitOrigin?: GitOrigin | undefined;
  socketBindings?: PublicSocketBinding[] | undefined;
  revision?: number;
  storageId?: unknown;
  enterpriseBlocked?: GuestCapability[];
  folders?: string[] | undefined;
  update?: { version: string };
};
