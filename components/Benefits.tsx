import Icon from "./Icon";

const benefits = [
  "Find out why your posts and ads are not bringing customers",
  "Get a marketing plan made for your business, not a copy-paste template",
  "Know exactly what to do first",
  "Learn how AI can help you market faster",
  "Walk away with a plan you can use right away",
];

export default function Benefits() {
  return (
    <section className="section-shell grid gap-9 pb-20 sm:pb-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-14" aria-labelledby="benefits-title">
      <div>
        <span className="icon-tile"><Icon name="sparkles" /></span>
        <h2 id="benefits-title" className="section-heading mt-6 max-w-sm">How you benefit from this consultation</h2>
      </div>
      <ul className="divide-y divide-line">
        {benefits.map((benefit) => <li key={benefit} className="flex items-start gap-4 py-5 first:pt-0 last:pb-0"><span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand"><Icon name="check" className="h-4 w-4" /></span><p className="text-base leading-7 text-body sm:text-lg">{benefit}</p></li>)}
      </ul>
    </section>
  );
}
