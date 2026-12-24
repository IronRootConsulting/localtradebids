import { createFileRoute } from "@tanstack/react-router";
import {
  CountyTradeView,
  countyTradeHead,
  loadCountyTradePage,
} from "@/components/site/listingPages";
import { ensureStateData } from "@/data/stateData";

export const Route = createFileRoute("/$state/$county/$trade")({
  loader: async ({ params }) => {
    await ensureStateData(params.state);
    return loadCountyTradePage(params.state, params.county, params.trade);
  },
  head: ({ loaderData, params }) => countyTradeHead(loaderData, params.state),
  component: Page,
});

function Page() {
  const { state, county, trade, sample } = Route.useLoaderData();
  return <CountyTradeView state={state} county={county} trade={trade} sample={sample} />;
}
