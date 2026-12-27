import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { PublicPage } from "@/data/ltb";
import type { StateDataFile } from "@/data/stateData";
import { isHomeState, isListingStateSlug } from "@/data/listingStates";

export const STATE_DATA_DIR = join(process.cwd(), "src/data/states");

export function readStateDataFile(slug: string): StateDataFile {
  return JSON.parse(readFileSync(join(STATE_DATA_DIR, `${slug}.json`), "utf8")) as StateDataFile;
}

export function readAllStateDataFiles(): StateDataFile[] {
  return readdirSync(STATE_DATA_DIR)
    .filter((file) => file.endsWith(".json"))
    .sort()
    .map((file) => JSON.parse(readFileSync(join(STATE_DATA_DIR, file), "utf8")) as StateDataFile);
}

export type StatePageEntry = { state: string; key: string; page: PublicPage };

/** Every export page, keeping Florida and Washington keys that share a page_key. */
export function readAllPublicPageEntries(): StatePageEntry[] {
  const entries: StatePageEntry[] = [];
  for (const data of readAllStateDataFiles()) {
    for (const [key, page] of Object.entries(data.pages)) {
      entries.push({ state: data.state, key, page });
    }
  }
  return entries;
}

/**
 * Flattened page map. Colliding keys keep the last file in directory order, so tests
 * that need Florida's Washington County pages must use readStatePages / entries.
 */
export function readAllPublicPages(): Record<string, PublicPage> {
  const pages: Record<string, PublicPage> = {};
  for (const data of readAllStateDataFiles()) Object.assign(pages, data.pages);
  return pages;
}

/**
 * page key -> state slug of the file that holds it. Florida county keys carry no state
 * prefix, so Florida's Washington County keys ("washington", "washington/<trade>") look
 * like Washington state keys; the file they live in tells them apart. When both files
 * have the same key, this map cannot name a single owner.
 */
export function readPageKeyStates(): Record<string, string> {
  const owner: Record<string, string> = {};
  for (const data of readAllStateDataFiles()) {
    for (const key of Object.keys(data.pages)) {
      if (!(key in owner) || data.state === "florida") owner[key] = data.state;
    }
  }
  return owner;
}

/** Pages of one state file only (keys can repeat across state files). */
export function readStatePages(slug: string): Record<string, PublicPage> {
  return readStateDataFile(slug).pages;
}

type ManifestPage = { page_key: string };

/**
 * Split the export manifest into per-state blocks. Florida is listed first with
 * unprefixed keys, including Washington County ("washington"). Washington State's
 * home key is also "washington", but that block starts only after Florida's pages.
 */
export function splitManifestPagesByState<T extends ManifestPage>(pages: T[]): Record<string, T[]> {
  const byState: Record<string, T[]> = { florida: [] };
  let current = "florida";
  let floridaClosed = false;
  for (const page of pages) {
    const key = page.page_key;
    const isOtherStateHome = key !== "home" && isListingStateSlug(key) && !isHomeState(key);
    if (isOtherStateHome && !(key === "washington" && !floridaClosed)) {
      floridaClosed = true;
      current = key;
      byState[current] ??= [];
    }
    byState[current]!.push(page);
  }
  return byState;
}
