import { SITE_URL as FROZEN_SITE_URL } from "@/config/brand";

/** Server-only live SITE_URL.
 *
 * Reads the runtime `SITE_URL` env var/secret when set (e.g. on Cloudflare
 * Workers), falling back to `config/brand.ts`'s build-time value. Never
 * import this from a `"use client"` file. */
export const SITE_URL = (process.env.SITE_URL || FROZEN_SITE_URL).replace(/\/+$/, "");

export const SITE_HOSTNAME = new URL(SITE_URL).hostname.replace(/^www\./, "");

/** Live counterpart to config/brand's emailAt() -- see its own comment. */
export function emailAt(local: string): string {
  return `${local}@${SITE_HOSTNAME}`;
}
