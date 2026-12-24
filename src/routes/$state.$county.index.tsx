import { createFileRoute } from "@tanstack/react-router";
import { CountyIndexPage, countyPageHead, loadCountyPage } from "@/components/site/listingPages";
import { ensureStateData } from "@/data/stateData";

export const Route = createFileRoute("/$state/$county/")({
  loader: async ({ params }) => {
    await ensureStateData(params.state);
    return loadCountyPage(params.state, params.county);
  },
  head: ({ loaderData, params }) => countyPageHead(loaderData, params.state),
  component: Page,
});

function Page() {
  const { state, county, sample } = Route.useLoaderData();
  return <CountyIndexPage state={state} county={county} sample={sample} />;
}
