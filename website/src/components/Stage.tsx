import type { ReactNode } from "react";
import type { Replay } from "../lib/useReplay";

/** The test clip with a place for overlays on top. */
export function Stage({
  replay,
  children,
  className = "",
}: {
  replay: Replay;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative aspect-[848/478] w-full overflow-hidden bg-coal ${className}`}>
      <video
        ref={replay.video}
        src="/footage/session.mp4"
        poster="/footage/poster.webp"
        muted
        playsInline
        loop={replay.loop}
        preload="auto"
        className="absolute inset-0 h-full w-full"
        aria-label="Test clip of two cooks. One chops peppers without a mask, the other uses a phone without gloves, hairnet or mask."
      />
      {children}
    </div>
  );
}
