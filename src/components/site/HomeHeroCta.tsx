import { PLAN_COPY } from "@/config/planCopy";

export const HOME_HERO_CTA_LABEL = PLAN_COPY.heroPlansCta;

export function HomeHeroCta() {
  return (
    <div className="flex max-w-full min-w-0 flex-wrap items-start gap-4">
      <a href="#sample-band" className="btn-primary w-fit max-w-full min-w-0 whitespace-normal text-center">
        {PLAN_COPY.heroSampleCta}
      </a>
      <a href="/pricing/" className="btn-outline w-fit">
        {PLAN_COPY.heroPlansCta}
      </a>
    </div>
  );
}
