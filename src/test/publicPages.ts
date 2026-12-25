import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { PublicPage } from "@/data/ltb";
import type { StateDataFile } from "@/data/stateData";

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

export function readAllPublicPages(): Record<string, PublicPage> {
  const pages: Record<string, PublicPage> = {};
  for (const data of readAllStateDataFiles()) Object.assign(pages, data.pages);
  return pages;
}

/**
 * page key -> state slug of the file that holds it. Florida county keys carry no state
 * prefix, so Florida's Washington County keys ("washington", "washington/<trade>") look
 * like Washington state keys; the file they live in tells them apart.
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
