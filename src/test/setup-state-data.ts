import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { registerStatePages } from "@/data/statePageCache";
import type { StateDataFile } from "@/data/stateData";

const dir = join(process.cwd(), "src/data/states");
for (const file of readdirSync(dir)) {
  if (!file.endsWith(".json")) continue;
  const data = JSON.parse(readFileSync(join(dir, file), "utf8")) as StateDataFile;
  registerStatePages(data.state, data.pages);
}
