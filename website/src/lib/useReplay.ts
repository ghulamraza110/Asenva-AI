import { useCallback, useEffect, useRef, useState } from "react";
import { frameAt, session } from "./session";

/** Plays the test clip and reports which analysed frame is on screen. */
export function useReplay({ autoPlay = true, loop = true } = {}) {
  const video = useRef<HTMLVideoElement>(null);
  const wanted = useRef(false);
  const [index, setIndex] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [playing, setPlaying] = useState(false);

  const sync = useCallback(() => {
    const el = video.current;
    if (!el) return;
    const next = frameAt(el.currentTime);
    setIndex(next);
    setFurthest((f) => Math.max(f, next));
  }, []);

  const play = useCallback(() => {
    wanted.current = true;
    const el = video.current;
    if (!el) return;
    if (el.ended) el.currentTime = 0;
    el.play().catch(() => setPlaying(false));
  }, []);
  const pause = useCallback(() => {
    wanted.current = false;
    video.current?.pause();
  }, []);
  const seek = useCallback((i: number) => {
    const el = video.current;
    if (el) el.currentTime = session.frames[i].t + 0.01;
    setIndex(i);
    setFurthest((f) => Math.max(f, i));
  }, []);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    let raf = 0;
    const tick = () => {
      sync();
      raf = requestAnimationFrame(tick);
    };
    const onPlay = () => {
      setPlaying(true);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    const onPause = () => {
      setPlaying(false);
      cancelAnimationFrame(raf);
      sync();
    };
    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    el.addEventListener("seeked", sync);

    // People who prefer less motion get a still frame with confirmed results instead of autoplay.
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (autoPlay && !still) wanted.current = true;
    else if (autoPlay) seek(14);

    const onScreen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) el.pause();
        else if (wanted.current) el.play().catch(() => setPlaying(false));
      },
      { threshold: 0.15 },
    );
    onScreen.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      onScreen.disconnect();
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("seeked", sync);
    };
  }, [autoPlay, seek, sync]);

  return { video, index, furthest, playing, play, pause, seek, loop, frame: session.frames[index] };
}
export type Replay = ReturnType<typeof useReplay>;
