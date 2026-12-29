import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import {
  DeliveryNote,
  PricingCards,
  PlansOpenSoonNote,
} from "@/components/site/PricingCards";
import { PricingFaq } from "@/components/site/PricingFaq";
import { PageIntro, SampleBand, SampleConditions, TradeScopeList } from "@/components/site/ui";
import { PLAN_COPY, fillPublishedListingLine } from "@/config/planCopy";
import { nationalLiveCountArea } from "@/lib/liveCounts";

export const Route = createFileRoute("/pricing")({
  head: () =>
    pageHead({
      title: "Pricing | LocalTradeBids Bid Alerts",
      description: PLAN_COPY.pricingIntro,
      path: "/pricing",
    }),
  component: Page,
});

function Page() {
  const live = nationalLiveCountArea();
  return (
    <>
      <PageIntro title={PLAN_COPY.pricingHeading}>
        {PLAN_COPY.pricingIntro}
      </PageIntro>
      <p className="mb-6 text-slate">{fillPublishedListingLine(live.count, live.area)}</p>
      <PricingCards />
      <PlansOpenSoonNote />
      <DeliveryNote />
      <section className="mt-10 max-w-3xl" aria-labelledby="seven-trades">
        <h2 id="seven-trades" className="text-xl font-bold text-brand">
          What the eight trades cover
        </h2>
        <TradeScopeList />
      </section>
      <section className="mt-12" aria-labelledby="not-ready">
        <h2 id="not-ready" className="text-2xl font-bold text-brand">
          Not ready to pay?
        </h2>
        <p className="mt-2 text-slate">
          Get the free weekly sample first and see the kind of bids we send.
        </p>
        <SampleConditions />
      </section>
      <SampleBand />
      <PricingFaq />
    </>
  );
}
