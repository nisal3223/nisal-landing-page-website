import type { Metadata } from "next";
import Header from "@/components/Header";
import Icon from "@/components/Icon";
import VideoEmbed from "@/components/VideoEmbed";
import { whatsappUrl } from "@/lib/config";

export const metadata: Metadata = {
  title: "Thank You | Digital Nisal",
  robots: { index: false, follow: false },
};

const steps = [
  { icon: "phone" as const, title: "Keep your phone nearby", description: "We will message you on WhatsApp to confirm your time." },
  { icon: "chat" as const, title: "Think about your business", description: "What do you sell, and what is not working? Bring your questions." },
  { icon: "calendar" as const, title: "Make time for your plan", description: "Pick a time with us when you can focus for 1 hour." },
];

export default function ThankYou() {
  return (
    <><Header /><main className="thank-you-bg px-5 pb-16 pt-6 sm:px-8 sm:pb-24 sm:pt-16">
      <div className="mx-auto max-w-[960px]">
        <div className="mx-auto max-w-[740px] text-center">
          <div className="flex items-center justify-center gap-2 sm:flex-col sm:gap-6">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-brand/35 bg-brand/10 text-brand sm:h-16 sm:w-16"><Icon name="check" className="h-4 w-4 sm:h-8 sm:w-8" /></span>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Consultation requested</p>
          </div>
          <h1 className="mt-4 text-[2rem] font-extrabold leading-[1.18] tracking-[-0.045em] text-ink sm:text-5xl"><span className="gradient-text">Congratulations!</span><br />Your next step starts here.</h1>
        </div>
        <section aria-labelledby="welcome-title" className="mx-auto mt-5 max-w-[820px] sm:mt-8">
          <h2 id="welcome-title" className="mb-3 text-center text-lg font-semibold tracking-tight text-ink sm:mb-5 sm:text-2xl">A personal welcome from Digital Nisal</h2>
          <VideoEmbed />
          <p className="mx-auto mt-6 max-w-[620px] text-center text-base leading-8 text-body sm:text-lg">Your free consultation request is in. We will message you on WhatsApp to confirm a time for your 1-hour AI marketing consultation and personalized 10-day marketing plan.</p>
        </section>
        <section aria-labelledby="next-title" className="mt-12 rounded-[1.75rem] border border-line bg-mist p-6 sm:p-9">
          <h2 id="next-title" className="text-2xl font-bold tracking-tight text-ink">What happens next</h2>
          <ol className="mt-7 grid gap-8 md:grid-cols-3">
            {steps.map((step) => <li key={step.title}><span className="icon-tile"><Icon name={step.icon} /></span><h3 className="mt-4 text-base font-semibold text-ink">{step.title}</h3><p className="mt-2 text-sm leading-7 text-body">{step.description}</p></li>)}
          </ol>
        </section>
        <section aria-labelledby="whatsapp-title" className="mx-auto mt-12 max-w-[580px] text-center">
          <h2 id="whatsapp-title" className="text-2xl font-bold tracking-tight text-ink">Let’s connect on WhatsApp</h2>
          <p className="mt-3 text-base leading-7 text-body">Have a question before we talk? Message me directly.</p>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="whatsapp-button mt-6"><Icon name="chat" className="h-5 w-5 shrink-0" />Message Nisal on WhatsApp</a>
          <p className="mt-4 text-sm text-body">+977 9813222578</p>
        </section>
      </div>
    </main></>
  );
}
