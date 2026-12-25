import { createFileRoute } from "@tanstack/react-router";
import {
  loadStatewideTradePage,
  StatewideTradeView,
  statewideTradeHead,
} from "@/components/site/listingPages";
import { ensureStateData } from "@/data/stateData";

export const Route = createFileRoute("/$state/trade/$trade")({
  loader: async ({ params }) => {
    await ensureStateData(params.state);
    return loadStatewideTradePage(params.state, params.trade);
  },
  head: ({ loaderData, params }) => statewideTradeHead(loaderData, params.state),
  component: TradePage,
});

function TradePage() {
  const { state, trade, sample } = Route.useLoaderData();
  return <StatewideTradeView state={state} trade={trade} sample={sample} />;
}
