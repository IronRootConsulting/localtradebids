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
  // Callers that know the listing state must pass it. Florida county keys carry no
  // prefix, so "washington" / "washington/<trade>" are Florida's Washington County
  // pages in florida.json and Washington State pages in washington.json.
  if (stateSlug) return cache.get(stateSlug)?.[pageKey];
  const slug = stateSlugForPageKey(pageKey);
  return cache.get(slug)?.[pageKey];
}

export function getLoadedStatePages(slug: string): Record<string, PublicPage> | undefined {
  return cache.get(slug);
}

export function loadedPublicPages(): Record<string, PublicPage> {
  const out: Record<string, PublicPage> = {};
  for (const pages of cache.values()) Object.assign(out, pages);
  return out;
}
