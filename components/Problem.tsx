import Icon from "./Icon";

const problems = ["You post. You boost. You spend.", "But customers don't come.", "You don't have a clear plan.", "You're not sure what to do first."];

export default function Problem() {
  return (
    <section className="section-shell pb-20 sm:pb-24" aria-labelledby="problem-title">
      <div className="grid gap-9 rounded-[2rem] border border-line bg-mist p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16 lg:p-14">
        <div>
          <span className="icon-tile"><Icon name="chat" /></span>
          <h2 id="problem-title" className="section-heading mt-6">Sound familiar?</h2>
          <p className="mt-5 max-w-sm text-base leading-8 text-body sm:text-lg">Get a plan made for your business. Know what to do first.</p>
        </div>
        <ul className="space-y-3">
          {problems.map((problem) => <li key={problem} className="flex items-center gap-4 rounded-2xl border border-line bg-surface px-5 py-5 text-base font-medium text-ink shadow-[0_3px_12px_-8px_#0b1f4b20]"><span className="h-px w-4 shrink-0 bg-brand" aria-hidden="true" />{problem}</li>)}
        </ul>
      </div>
    </section>
  );
}
