"use client";

import { useEffect, useRef, useState } from "react";

const MESSAGE = "Welcome to BioZest Healthcare Private Limited";

// Speaks a welcome line when the hero video plays. Browsers block sound until the
// visitor interacts with the page, so if the first try is blocked we retry on the
// first click / tap / key press.
export default function HeroWelcome() {
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(false);
  const spokenRef = useRef(false);

  useEffect(() => {
    mutedRef.current = muted;
    if (muted && typeof window !== "undefined") window.speechSynthesis?.cancel();
  }, [muted]);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (sessionStorage.getItem("welcome-spoken")) return;

    const synth = window.speechSynthesis;
    const video = document.querySelector<HTMLVideoElement>(".hero-bg-video");
    const events = ["pointerdown", "keydown", "touchstart"] as const;

    const speak = () => {
      if (spokenRef.current || mutedRef.current) return;
      const u = new SpeechSynthesisUtterance(MESSAGE);
      u.lang = "en-IN";
      u.rate = 0.95;
      u.volume = 1;
      const voices = synth.getVoices();
      const voice =
        voices.find((v) => v.lang === "en-IN") ||
        voices.find((v) => v.lang.startsWith("en"));
      if (voice) u.voice = voice;
      u.onstart = () => {
        spokenRef.current = true;
        sessionStorage.setItem("welcome-spoken", "1");
        cleanup();
      };
      if (synth.speaking || synth.pending) synth.cancel();
      synth.resume();
      synth.speak(u);
    };

    const cleanup = () => {
      events.forEach((ev) => window.removeEventListener(ev, speak));
      video?.removeEventListener("play", speak);
    };

    // try right away (works if the browser allows it), and keep retrying on every
    // click / tap / key press until it actually starts speaking.
    events.forEach((ev) => window.addEventListener(ev, speak));
    video?.addEventListener("play", speak);
    synth.getVoices();
    speak();

    return cleanup;
  }, []);

  return (
    <button
      type="button"
      className="hero-sound-toggle"
      onClick={() => setMuted((m) => !m)}
      aria-label={muted ? "Unmute welcome voice" : "Mute welcome voice"}
      title={muted ? "Unmute welcome voice" : "Mute welcome voice"}
    >
      {muted ? "🔇" : "🔊"}
    </button>
  );
}
