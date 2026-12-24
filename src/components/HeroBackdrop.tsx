import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import loop from "@/assets/shop-interior-loop.mp4.asset.json";
import { IMAGES } from "@/lib/shop";

/** Full-bleed opening scene: a still photo with a slow looping video over it. */
export function HeroBackdrop() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videoRef.current?.pause();
      setPlaying(false);
    }
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <img
        src={IMAGES.hero}
        alt=""
        fetchPriority="high"
        width={2200}
        height={1461}
        className="absolute inset-0 -z-30 size-full object-cover"
      />
      <video
        ref={videoRef}
        src={loop.url}
        poster={IMAGES.hero}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-hero-veil" />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause background video" : "Play background video"}
        className="absolute right-6 bottom-6 z-10 grid size-10 place-items-center rounded-full border border-foreground/30 text-foreground/80 backdrop-blur-sm transition-colors hover:border-primary hover:text-primary md:right-10"
      >
        {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
      </button>
    </>
  );
}
