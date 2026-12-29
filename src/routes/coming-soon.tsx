import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead, pageUrl } from "@/lib/seo";
import { PageIntro } from "@/components/site/ui";

export const COMING_SOON_REDIRECT_TO = "/states/";

export const Route = createFileRoute("/coming-soon")({
  head: () => {
    const head = pageHead({
      title: "States We Cover | LocalTradeBids",
      description:
        "Browse LocalTradeBids coverage by state. Open a live state to see counties, trades, and current public bids.",
      path: "/coming-soon",
      noindex: true,
    });
    return {
      ...head,
      meta: [
        ...head.meta,
        { httpEquiv: "refresh", content: `0;url=${COMING_SOON_REDIRECT_TO}` },
      ],
      links: [{ rel: "canonical", href: pageUrl("/states") }],
    };
  },
  component: Page,
});

function Page() {
  return (
    <>
      <PageIntro title="All 50 states are live">
        This page has moved. Browse bids by state.
      </PageIntro>
      <p>
        <Link to="/states/" className="link">
          See all states
        </Link>
      </p>
    </>
  );
}
