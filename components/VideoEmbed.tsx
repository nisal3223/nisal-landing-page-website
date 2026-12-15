"use client";

import { useRef, useState } from "react";

export default function VideoEmbed() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  async function playWelcome() {
    const video = videoRef.current;
    if (!video) return;
    try {
      await video.play();
      video.focus();
    } catch {
      setFailed(true);
    }
  }

  return (
    <div className="video-frame relative overflow-hidden rounded-2xl border border-brand/25">
      <video
        ref={videoRef}
        src="/welcome.mp4"
        poster="/welcome-poster.jpg"
        width={1922}
        height={1080}
        className="block h-auto w-full"
        controls={started || failed}
        playsInline
        preload="none"
        tabIndex={started || failed ? 0 : -1}
        aria-label="Welcome message from Digital Nisal"
        onPlaying={() => { setFailed(false); setStarted(true); }}
        onError={() => setFailed(true)}
      />
      {!started && !failed && (
        <button
          type="button"
          aria-label="Play welcome video"
          onClick={playWelcome}
          className="absolute left-1/2 top-1/2 grid h-12 w-[68px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[14px] bg-[#ff0033] shadow-lg transition-colors hover:bg-red-600"
        >
          <span aria-hidden="true" className="ml-1 border-y-[10px] border-l-[18px] border-y-transparent border-l-white" />
        </button>
      )}
      {failed && <p role="status" className="p-3 text-center text-sm text-ink">Having trouble playing the video? <a className="underline" href="/welcome.mp4">Open the original video</a>.</p>}
    </div>
  );
}
