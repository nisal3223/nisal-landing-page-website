import Icon from "./Icon";

const steps = [
  { icon: "calendar" as const, title: "Book your call.", body: "Fill out the short form below." },
  { icon: "chat" as const, title: "Talk about your business (1 hour).", body: "We discuss what you sell, who you sell to, and what is not working." },
  { icon: "plan" as const, title: "Get your customized plan.", body: "You receive a digital marketing plan built for your business, ready to use." },
];

export default function Process() {
  return (
    <section className="border-y border-line bg-mist py-16 sm:py-20" aria-labelledby="process-title">
      <div className="section-shell">
        <h2 id="process-title" className="section-heading text-center">How it works</h2>
        <ol className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-9">
          {steps.map((step) => <li key={step.title} className="relative text-center"><span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-brand/20 bg-surface text-brand shadow-[0_8px_24px_-12px_#e6bf7020]"><Icon name={step.icon} /></span><h3 className="mx-auto mt-6 max-w-[270px] text-lg font-bold leading-7 tracking-[-0.025em] text-ink">{step.title}</h3><p className="mx-auto mt-3 max-w-[290px] text-base leading-7 text-body">{step.body}</p></li>)}
        </ol>
      </div>
    </section>
  );
}
