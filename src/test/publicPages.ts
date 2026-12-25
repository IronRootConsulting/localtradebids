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
