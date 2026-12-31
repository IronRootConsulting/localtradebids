import { createFileRoute, Link } from "@tanstack/react-router";
import { isSampleTradePickerOn } from "@/config/site";
import { pageHead } from "@/lib/seo";
import { SamplePreferencesForm } from "@/components/site/SamplePreferencesForm";

export { SAMPLE_PREFS_SUCCESS } from "@/components/site/SamplePreferencesForm";

export const Route = createFileRoute("/sample-preferences")({
  head: () => {
    if (!isSampleTradePickerOn()) {
      return pageHead({
        title: "Not found",
        description: "",
        path: "/sample-preferences",
        noindex: true,
      });
    }
    return pageHead({
      title: "Update sample preferences | LocalTradeBids",
      description:
        "Update trade and county preferences for an existing LocalTradeBids free weekly sample.",
      path: "/sample-preferences",
      noindex: true,
    });
  },
  component: Page,
});

function Page() {
  if (!isSampleTradePickerOn()) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-5xl font-bold text-brand">Page not found</h1>
        <p className="mt-4 text-slate">That page doesn't exist or has moved.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary">Go home</Link>
          <Link to="/states/" className="btn-outline">Browse states</Link>
        </div>
      </div>
    );
  }
  return <SamplePreferencesForm />;
}
