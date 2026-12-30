"use client";

import { useEffect, useRef, useState } from "react";

// Says the welcome line (public/audio/welcome.mp3) as the hero video starts, then turns
// on the video's own sound until the video ends. Browsers block sound until the visitor
// interacts with the page, so if the first try is blocked it starts on the first click /
// tap / key press. The button replays or stops it.
export default function HeroSound() {
  const button = useRef<HTMLButtonElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = button.current;
    const hero = el?.closest(".hero");
    const video = hero?.querySelector<HTMLVideoElement>(".hero-bg-video");
    if (!el || !hero || !video) return;

    const audio = new Audio("/audio/welcome.mp3");
    const events = ["click", "keydown", "touchend"] as const;
    const stopWaiting = () => events.forEach(ev => window.removeEventListener(ev, first));

    let last = 0;
    const silence = () => { audio.pause(); video.muted = true; setOn(false); };
    const play = () => {
      video.muted = true;
      last = 0;
      video.currentTime = 0; // the voice starts together with the video
      audio.currentTime = 0;
      audio.play().then(stopWaiting).catch(() => {});
    };
    function first(e: Event) {
      if (!el!.contains(e.target as Node)) play();
      stopWaiting();
    }
    const toggle = () => { stopWaiting(); if (audio.paused && video.muted) play(); else silence(); };
    const playing = () => setOn(true);
    // welcome line finished: carry on with the video's sound, without restarting the picture
    const videoSound = () => {
      video.muted = false;
      setOn(true);
      video.play().catch(() => { silence(); video.play().catch(() => {}); });
    };
    // the video keeps looping, but its sound plays only once
    const onTime = () => {
      if (!video.muted && video.currentTime < last - 1) silence();
      last = video.currentTime;
    };
    const io = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) silence(); });

    events.forEach(ev => window.addEventListener(ev, first));
    audio.addEventListener("play", playing);
    audio.addEventListener("ended", videoSound);
    video.addEventListener("timeupdate", onTime);
    el.addEventListener("click", toggle);
    io.observe(hero);
    play();

    return () => {
      stopWaiting();
      el.removeEventListener("click", toggle);
      io.disconnect();
      audio.removeEventListener("ended", videoSound);
      video.removeEventListener("timeupdate", onTime);
      audio.pause();
      video.muted = true;
    };
  }, []);

  return (
    <button ref={button} type="button" aria-pressed={on}
      className="absolute bottom-5 right-5 z-10 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2.5 text-sm font-semibold text-wine max-sm:bottom-4 max-sm:right-4 max-sm:gap-1.5 max-sm:px-3 max-sm:py-2 max-sm:text-[11.5px] shadow-lg transition hover:bg-white">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 max-sm:size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 5 6 9H3v6h3l5 4V5Z" />
        {on ? <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a9 9 0 0 1 0 12" /> : <path d="m16 9 6 6m0-6-6 6" />}
      </svg>
      {on ? "Sound on" : "Play welcome"}
    </button>
  );
}
