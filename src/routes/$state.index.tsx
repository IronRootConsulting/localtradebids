import { createFileRoute } from "@tanstack/react-router";
import { requireLiveListingState, StateIndexPage, stateIndexHead } from "@/components/site/listingPages";
import { ensureStateData } from "@/data/stateData";

export const Route = createFileRoute("/$state/")({
  loader: async ({ params }) => {
    requireLiveListingState(params.state);
    await ensureStateData(params.state);
  },
  head: ({ params }) => stateIndexHead(params.state),
  component: Page,
});

function Page() {
  const { state } = Route.useParams();
  return <StateIndexPage stateSlug={state} />;
}
