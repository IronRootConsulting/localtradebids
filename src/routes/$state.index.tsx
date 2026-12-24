import { createFileRoute } from "@tanstack/react-router";
import { StateIndexPage, stateIndexHead } from "@/components/site/listingPages";

export const Route = createFileRoute("/$state/")({
  head: ({ params }) => stateIndexHead(params.state),
  component: Page,
});

function Page() {
  const { state } = Route.useParams();
  return <StateIndexPage stateSlug={state} />;
}
