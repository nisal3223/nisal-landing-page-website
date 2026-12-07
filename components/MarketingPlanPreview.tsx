import Icon from "./Icon";

export default function MarketingPlanPreview() {
  return (
    <div
      className="plan-preview relative mx-auto w-full max-w-[430px] px-5 py-6 sm:px-8 sm:py-8"
      role="img"
      aria-label="A cream-and-gold Digital Nisal document cover: Free 10-Day Marketing Plan, made for your business. Content, Ads, AI."
    >
      <div className="plan-halo" aria-hidden="true" />
      <div className="plan-paper relative isolate text-left" aria-hidden="true">
        <div className="plan-paper-back" />
        <div className="plan-cover relative overflow-hidden rounded-[3px_16px_16px_3px]">
          <div className="px-6 pb-6 pt-7 sm:px-8 sm:pt-9">
            <div className="flex items-center justify-between gap-3 border-b border-[#342e2025] pb-4">
              <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#27291e]">Digital Nisal</span>
              <Icon name="sparkles" className="h-5 w-5 text-[#95702f]" />
            </div>
            <div className="mt-6 flex items-center gap-3">
              <span className="text-[5.5rem] font-extrabold leading-[0.9] tracking-[-0.09em] text-[#26291f] sm:text-[7rem]">10</span>
              <span className="border-l border-[#aa8145] pl-3 text-sm font-bold uppercase leading-6 tracking-[0.16em] text-[#82612f]">Day</span>
            </div>
            <p className="mt-5 text-[clamp(1.65rem,4vw,2.3rem)] font-extrabold uppercase leading-[1.05] tracking-[-0.045em] text-[#26291f]">Marketing<br /><span className="text-[#94702e]">Plan.</span></p>
            <p className="mt-4 text-sm font-medium leading-6 text-[#625c4c]">Made for your business.<br />Ready to put into action.</p>
          </div>
          <div className="relative overflow-hidden bg-[#23281f] px-6 pb-6 pt-6 text-[#f6e8c9] sm:px-8">
            <svg viewBox="0 0 280 100" fill="none" className="mb-4 h-auto w-full" aria-hidden="true">
              <rect x="1" y="1" width="166" height="98" rx="9" stroke="#d8b76c" strokeOpacity=".35" />
              <circle cx="17" cy="17" r="5" fill="#e6bf70" />
              <path d="M30 17h51" stroke="#d8b76c" strokeWidth="3" strokeLinecap="round" />
              <rect x="13" y="31" width="72" height="54" rx="5" fill="#e6bf70" fillOpacity=".12" />
              <path d="m31 53 27-10v29L31 62v-9Z" stroke="#e6bf70" strokeWidth="2" strokeLinejoin="round" />
              <path d="m35 64 4 10h7l-3-7M64 48l5-3m-5 20 5 3m-3-12h7" stroke="#e6bf70" strokeWidth="2" strokeLinecap="round" />
              <path d="M99 40h49m-49 12h38m-38 12h43" stroke="#eee0c0" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" />
              <rect x="98" y="75" width="32" height="9" rx="4.5" fill="#e6bf70" />
              <circle cx="228" cy="48" r="35" stroke="#e6bf70" strokeOpacity=".3" />
              <circle cx="228" cy="48" r="23" stroke="#e6bf70" strokeOpacity=".6" />
              <circle cx="228" cy="48" r="10" fill="#e6bf70" />
              <path d="m242 56 7 33 7-10 12-2-26-21Z" fill="#f5e5bd" stroke="#23281f" strokeWidth="3" strokeLinejoin="round" />
            </svg>
            <div className="flex items-center justify-between gap-2 border-t border-[#e6bf7033] pt-4 text-[11px] font-semibold uppercase tracking-[0.16em] sm:text-xs">
              <span>Content</span><span className="text-[#b79b60]">/</span><span>Ads</span><span className="text-[#b79b60]">/</span><span>AI</span>
            </div>
          </div>
          <div className="absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-[#75634d22] to-transparent" />
        </div>
        <div className="absolute -right-3 -top-4 flex h-[72px] w-[72px] rotate-[9deg] items-center justify-center rounded-full border-[3px] border-[#0c0d0b] bg-gradient-to-br from-[#f7df9f] to-[#c39443] text-center text-xs font-extrabold uppercase leading-4 tracking-[0.08em] text-[#302514] shadow-lg sm:-right-5 sm:h-[84px] sm:w-[84px]">Free<br />Plan</div>
      </div>
    </div>
  );
}
