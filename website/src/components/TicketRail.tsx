import { AnimatePresence, domAnimation, LazyMotion, m, MotionConfig } from "framer-motion";
import { events } from "../lib/session";
import { Ticket } from "./Ticket";

/**
 * The steel rail above the pass where order tickets hang. Here each ticket is a
 * violation the detector confirmed in the clip playing above it.
 */
export function TicketRail({ upTo }: { upTo: number }) {
  const shown = events.filter((e) => e.frame <= upTo);
  return (
    <div className="relative">
      <div
        className="wrap relative overflow-x-auto overflow-y-hidden pb-2 [scrollbar-width:thin]"
        tabIndex={0}
        role="region"
        aria-label="Violations confirmed in the test clip"
      >
        <div className="min-w-max">
          <ol className="grid h-[16.25rem] grid-flow-col auto-cols-[9.1rem] items-start gap-2.5 pt-4 min-[84rem]:auto-cols-[minmax(0,1fr)] min-[84rem]:grid-cols-9 min-[84rem]:grid-flow-row">
            <LazyMotion features={domAnimation} strict>
              <MotionConfig reducedMotion="user">
                <AnimatePresence initial={false}>
                  {shown.map((e) => (
                    <m.li
                      key={e.evidence}
                      initial={{ y: "-100%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.5, ease: [0.2, 0.8, 0.3, 1] }}
                      className="drop-shadow-[0_6px_10px_rgb(16_41_31/0.22)]"
                    >
                      <Ticket event={e} />
                    </m.li>
                  ))}
                </AnimatePresence>
              </MotionConfig>
            </LazyMotion>
          </ol>
        </div>
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-[linear-gradient(#f3f5f4,#b9c1bd_45%,#8d9793_55%,#d4dad7)] shadow-[0_2px_5px_rgb(0_0_0/0.35)]"
        aria-hidden="true"
      />
    </div>
  );
}
