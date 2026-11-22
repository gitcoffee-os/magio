import { z } from 'zod';
import type { Metadata } from '@/lib/opencode/model';

const magioSchema = z.object({ magio: z.record(z.string(), z.json()) });

const workTitleSchema = z.object({ title: z.string().trim().min(1) });
const userWorkTitleSchema = workTitleSchema.extend({ by: z.literal('user') });

export function carriedWorkTitleOwner(metadata: Metadata | undefined): 'user' | 'agent' {
  const value = userWorkTitleSchema.safeParse(magioSchema.safeParse(metadata).data?.magio.workTitle);
  return value.success ? 'user' : 'agent';
}

export function withUserWorkTitle(metadata: Metadata, title: string): Metadata {
  const namespace = magioSchema.safeParse(metadata).data?.magio ?? {};
  return { ...metadata, magio: { ...namespace, workTitle: { title, by: 'user' } } };
}
