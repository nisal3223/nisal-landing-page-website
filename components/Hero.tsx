import Icon from "./Icon";
import MarketingPlanPreview from "./MarketingPlanPreview";

export default function Hero() {
  return (
    <section className="hero relative isolate px-5 pb-20 pt-12 text-center sm:px-8 sm:pb-28 sm:pt-16" aria-labelledby="hero-title">
      <div className="hero-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="hero-enter mx-auto grid max-w-[1160px] items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
        <div className="min-w-0 lg:text-left">
        <p className="hero-question mx-auto mb-7 max-w-[560px] text-xl font-semibold leading-[1.45] tracking-[-0.025em] sm:text-2xl lg:mx-0">Struggling to Sell Your<br className="hidden lg:block" /> Products or Services?</p>
        <h1 id="hero-title" className="text-[clamp(2.1rem,4.5vw,3.75rem)] font-extrabold leading-[1.12] tracking-[-0.055em] text-ink">
          <span className="headline-zoom block">
            Get a <span className="gradient-text">Free 10-Day<br className="hidden sm:block" /> Marketing Plan</span>
          </span>
          <span className="mt-3 block text-[0.66em] font-semibold leading-[1.25] tracking-[-0.035em]">Made for Your Business.</span>
        </h1>
        <p className="mx-auto mt-7 max-w-[600px] text-base leading-8 text-body sm:text-lg">Book a free 1-hour one-to-one AI marketing consultation. Leave with a customized 10-day plan you can start using right away.</p>
        <a href="#book-call" className="primary-button mt-8 inline-flex"><Icon name="calendar" className="h-5 w-5 shrink-0" />Book Free Consultation</a>
        </div>
        <MarketingPlanPreview />
        <div className="mx-auto max-w-[750px] space-y-2 text-sm leading-6 text-body sm:text-base lg:col-span-2">
          <p>This is a free 1-hour call with an AI marketing expert.</p>
          <p>It is for small and medium business owners who are working hard but not getting enough customers.</p>
          <p>We look at your business and build a plan that fits it.</p>
        </div>
      </div>
    </section>
  );
}
