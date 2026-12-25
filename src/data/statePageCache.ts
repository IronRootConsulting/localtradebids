/** In-memory cache of loaded per-state PUBLIC_PAGES maps. No JSON imports. */
import type { PublicPage } from "./ltb";
import { isHomeState, isListingStateSlug } from "./listingStates";

export type StateDataFilePages = Record<string, PublicPage>;

const cache = new Map<string, StateDataFilePages>();

export function stateSlugForPageKey(pageKey: string): string {
  if (pageKey === "home") return "florida";
  const first = pageKey.split("/")[0] ?? "";
  if (isListingStateSlug(first) && !isHomeState(first)) return first;
  return "florida";
}

export function registerStatePages(slug: string, pages: Record<string, PublicPage>): void {
  cache.set(slug, pages);
}

export function getLoadedPublicPage(pageKey: string, stateSlug?: string): PublicPage | undefined {
  if (stateSlug) return cache.get(stateSlug)?.[pageKey];
  const slug = stateSlugForPageKey(pageKey);
  const own = cache.get(slug)?.[pageKey];
  if (own) return own;
  // Florida county keys carry no state prefix, and Florida's Washington County keys
  // ("washington", "washington/<trade>") look like Washington state keys. If the state
  // file does not have the key, it is a Florida page.
  if (slug !== "florida") return cache.get("florida")?.[pageKey];
  return undefined;
}

export function getLoadedStatePages(slug: string): Record<string, PublicPage> | undefined {
  return cache.get(slug);
}

export function loadedPublicPages(): Record<string, PublicPage> {
  const out: Record<string, PublicPage> = {};
  for (const pages of cache.values()) Object.assign(out, pages);
  return out;
}
