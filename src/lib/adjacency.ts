import stateAdjacencyFile from "@/data/stateAdjacency.json";
import { formatCountyName } from "@/lib/countyName";
import { withBase } from "@/lib/base";

export type CountyNeighbor = {
  state: string;
  name: string;
  slug: string;
};

export type StateCountyAdjacency = {
  state: string;
  counties: Record<string, CountyNeighbor[]>;
};

type StateAdjacencyFile = {
  adjacency: Record<string, string[]>;
};

const STATE_ADJACENCY = (stateAdjacencyFile as StateAdjacencyFile).adjacency;

const cache = new Map<string, StateCountyAdjacency>();

export function neighboringStates(code: string): string[] {
  return (STATE_ADJACENCY[code] ?? []).filter((item) => item !== "DC");
}

/** Multi-State requires a connected graph: a new state must border at least one pick. */
export function stateCanJoinSelection(selected: string[], candidate: string): boolean {
  if (selected.includes(candidate)) return true;
  if (selected.length === 0) return true;
  const neighbors = new Set(neighboringStates(candidate));
  return selected.some((code) => neighbors.has(code));
}

export function formatNeighborLabel(neighbor: CountyNeighbor, homeState: string): string {
  const label = formatCountyName(neighbor.name);
  return neighbor.state === homeState ? label : `${label} (${neighbor.state})`;
}

export function neighborLabels(
  neighbors: CountyNeighbor[],
  homeState: string,
): string[] {
  return neighbors.map((neighbor) => formatNeighborLabel(neighbor, homeState));
}

export async function loadStateCountyAdjacency(
  state: string,
  fetchImpl: typeof fetch = fetch,
): Promise<StateCountyAdjacency | null> {
  const code = state.trim().toUpperCase();
  if (!code || code === "DC") return null;
  const cached = cache.get(code);
  if (cached) return cached;
  try {
    const response = await fetchImpl(withBase(`data/adjacency/${code}.json`));
    if (!response.ok) return null;
    const data = (await response.json()) as StateCountyAdjacency;
    if (!data || typeof data.counties !== "object" || data.counties === null) return null;
    cache.set(code, data);
    return data;
  } catch {
    return null;
  }
}

export function neighborsForCounty(
  data: StateCountyAdjacency | null,
  slug: string,
): CountyNeighbor[] | null {
  if (!data || !slug) return null;
  const neighbors = data.counties[slug];
  return Array.isArray(neighbors) ? neighbors : null;
}

/** Test helper: drop the in-memory cache between cases. */
export function clearCountyAdjacencyCache(): void {
  cache.clear();
}
