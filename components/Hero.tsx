import Icon from "./Icon";

export default function Hero() {
  return (
    <section className="hero relative isolate px-5 pb-20 pt-12 text-center sm:px-8 sm:pb-28 sm:pt-16" aria-labelledby="hero-title">
      <div className="hero-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="hero-enter mx-auto max-w-[1050px]">
        <p className="mx-auto mb-6 max-w-[560px] text-sm font-medium leading-6 text-body sm:text-base">Struggling to Sell Your Products or Services?</p>
        <h1 id="hero-title" className="text-[clamp(2.1rem,5.6vw,4.75rem)] font-extrabold leading-[1.12] tracking-[-0.055em] text-ink">
          <span className="headline-zoom block">
            Get a <span className="gradient-text">Free 10-Day<br className="hidden sm:block" /> Marketing Plan</span>
          </span>
          <span className="mt-3 block text-[0.66em] font-semibold leading-[1.25] tracking-[-0.035em]">Made for Your Business.</span>
        </h1>
        <p className="mx-auto mt-7 max-w-[600px] text-base leading-8 text-body sm:text-lg">Book a free 1-hour one-to-one AI marketing consultation. Leave with a customized 10-day plan you can start using right away.</p>
        <a href="#book-call" className="primary-button mt-8 inline-flex"><Icon name="calendar" className="h-5 w-5 shrink-0" />Book Free Consultation</a>
        <div className="mx-auto mt-10 max-w-[750px] space-y-2 text-sm leading-6 text-body sm:text-base">
          <p>This is a free 1-hour call with an AI marketing expert.</p>
          <p>It is for small and medium business owners who are working hard but not getting enough customers.</p>
          <p>We look at your business and build a plan that fits it.</p>
        </div>
      </div>
    </section>
  );
}
