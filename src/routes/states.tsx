import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { StatesDirectoryPage } from "@/components/site/StatesDirectory";

export const Route = createFileRoute("/states")({
  head: () =>
    pageHead({
      title: "States We Cover | LocalTradeBids",
      description:
        "Browse LocalTradeBids coverage by state. Open a live state to see counties, trades, and current public bids, or join the waitlist for upcoming states.",
      path: "/states",
    }),
  component: StatesDirectoryPage,
});
