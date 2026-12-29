import { STATE_SUMMARIES } from "@/data/ltb";
import { liveListingStates } from "@/data/listingStates";
import { PLAN_COPY } from "@/config/planCopy";

/** National total: sum of each live state's home-page openBids (same figures /states/ uses). */
export function nationalPublishedListingCount(): number {
  return liveListingStates().reduce(
    (sum, state) => sum + (STATE_SUMMARIES[state.slug]?.openBids ?? 0),
    0,
  );
}

/** State total from STATE_SUMMARIES, matching the states directory. */
export function statePublishedListingCount(stateSlug: string): number {
  return STATE_SUMMARIES[stateSlug]?.openBids ?? 0;
}

export function nationalLiveCountArea(): { count: number; area: string } {
  return { count: nationalPublishedListingCount(), area: PLAN_COPY.nationalAreaLabel };
}
