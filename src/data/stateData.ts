/** Lazy per-state bid pages. Homepage, /states/, and navigation must not import this module. */
import { PUBLIC_PAGES_AS_OF } from "./ltb";
import { LISTING_STATE_SLUGS } from "./listingStates";
import {
  getLoadedStatePages,
  registerStatePages,
  type StateDataFilePages,
} from "./statePageCache";

export type StateDataFile = {
  state: string;
  asOf: string;
  pages: StateDataFilePages;
};

export {
  getLoadedPublicPage,
  getLoadedStatePages,
  loadedPublicPages,
  registerStatePages,
  stateSlugForPageKey,
} from "./statePageCache";

const loaders = import.meta.glob<StateDataFile>("./states/*.json", {
  import: "default",
});

function globPath(slug: string): string {
  return `./states/${slug}.json`;
}

export async function loadStateData(slug: string): Promise<StateDataFile | null> {
  const cached = getLoadedStatePages(slug);
  if (cached) {
    return { state: slug, asOf: PUBLIC_PAGES_AS_OF, pages: cached };
  }
  const loader = loaders[globPath(slug)];
  if (!loader) return null;
  const data = await loader();
  if (data.state !== slug) {
    throw new Error(`State JSON ${slug} has state=${data.state}`);
  }
  registerStatePages(slug, data.pages);
  return data;
}

export async function ensureStateData(slug: string): Promise<void> {
  await loadStateData(slug);
}

export async function loadAllLiveStateData(slugs: readonly string[] = LISTING_STATE_SLUGS): Promise<void> {
  await Promise.all(slugs.map((slug) => loadStateData(slug)));
}

export function stateJsonGlobPaths(): string[] {
  return Object.keys(loaders).sort();
}
