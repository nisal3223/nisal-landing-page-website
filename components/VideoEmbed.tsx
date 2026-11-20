import { config } from "@/lib/config";
import { getVimeoEmbedUrl } from "@/lib/vimeo";
import Icon from "./Icon";

export default function VideoEmbed() {
  const src = getVimeoEmbedUrl(config.vimeoUrl);
  return (
    <div className="video-frame aspect-video overflow-hidden rounded-2xl border border-brand/25">
      {src ? <iframe src={src} title="Welcome to your free AI marketing consultation" className="h-full w-full" allow="fullscreen; picture-in-picture" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" /> : <div className="flex h-full flex-col items-center justify-center gap-3 px-5 text-center"><span className="flex h-12 w-12 items-center justify-center rounded-full border border-brand/35 bg-brand/10 text-brand sm:h-20 sm:w-20"><Icon name="play" className="h-6 w-6 sm:h-8 sm:w-8" /></span><p className="text-sm leading-6 text-body sm:text-base">Your welcome video will appear here</p></div>}
    </div>
  );
}
