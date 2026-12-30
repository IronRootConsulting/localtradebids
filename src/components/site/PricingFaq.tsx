import { pricingFaqEntries } from "@/config/planCopy";
import { FaqAnswer } from "@/components/site/FaqAnswer";

export function PricingFaq({ headingId = "pricing-faq" }: { headingId?: string }) {
  const entries = pricingFaqEntries();
  return (
    <section className="mt-12 max-w-3xl" aria-labelledby={headingId}>
      <h2 id={headingId} className="text-2xl font-bold text-brand">
        Pricing questions
      </h2>
      {entries.map((item) => (
        <div key={item.q}>
          <h3 className="mt-6 font-semibold text-ink">{item.q}</h3>
          <FaqAnswer className="mt-2 text-slate" text={item.a} />
        </div>
      ))}
    </section>
  );
}
