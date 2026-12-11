'use client';

import { useEffect, useRef, useState } from 'react';

/** One looping product demo from bezel.new: the MP4, its poster frame and its intrinsic size. */
export type ProductVideo = { src: string; poster: string; width: number; height: number };

const video = (name: string): ProductVideo => ({
  src: `/product-videos/${name}.mp4`,
  poster: `/product-videos/${name}.webp`,
  width: 1920,
  height: 1282,
});

/** Bezel's own recordings of its design guides, copied from the bezel.new site. */
export const GUIDE_VIDEOS = {
  color: video('ai-assisted-color-workflow'),
} as const;

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/**
 * Plays a looping video only while it is on screen, so off-screen clips do not download or decode.
 * With reduced motion it never autoplays and shows controls instead.
 */
function useInViewPlayback() {
  const ref = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const motion = window.matchMedia(REDUCED_MOTION);
    setReducedMotion(motion.matches);
    const onMotionChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
      if (event.matches) element.pause();
    };
    motion.addEventListener('change', onMotionChange);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting && !motion.matches) element.play().catch(() => undefined);
        else element.pause();
      },
      { rootMargin: '200px 0px', threshold: 0.1 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', onMotionChange);
    };
  }, []);

  return { ref, reducedMotion };
}

/**
 * A looping product demo. The recordings carry their own gradient frame, so the video fills the
 * panel edge to edge at its own aspect ratio, with no background of ours behind it.
 */
export function VideoPanel({ video: clip, alt }: { video: ProductVideo; alt: string }) {
  const { ref, reducedMotion } = useInViewPlayback();
  return (
    <div className="video-panel" style={{ aspectRatio: `${clip.width} / ${clip.height}` }}>
      <video
        ref={ref}
        className="video-panel__video"
        src={clip.src}
        poster={clip.poster}
        width={clip.width}
        height={clip.height}
        aria-label={alt}
        title={alt}
        muted
        loop
        playsInline
        controls={reducedMotion}
        preload="none"
        disablePictureInPicture
        disableRemotePlayback
        controlsList="nodownload noplaybackrate nofullscreen"
      />
    </div>
  );
}
