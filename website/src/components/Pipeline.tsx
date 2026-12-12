import { useRef, useState, type KeyboardEvent } from "react";
import { Check, X } from "lucide-react";
import { events, ITEMS, session } from "../lib/session";
import { Overlay } from "./Overlay";
import { Ticket } from "./Ticket";

const FRAME = session.frames[14];

/** Where workers 1 and 2 stood in each analysed frame up to this one. */
const trail = [1, 2].map((id) =>
  session.frames.slice(0, 15).map((f) => {
    const p = f.people.find((x) => x.id === id)!;
    return [(p.box[0] + p.box[2]) / 2, p.box[3] - 12];
  }),
);

const steps = [
  {
    name: "CCTV camera",
    title: "A fixed view of the work",
    body: "Any camera that sees people from the waist up will do: over the line, the pass or a prep bench.",
    note: "Recorded CCTV clips work today. Connecting directly to a camera’s network stream isn’t built yet.",
  },
  {
    name: "Video input",
    title: "One frame in five",
    body: "PurezaWala reads a video file, a still image or a webcam. For video it analyses every fifth frame, which is plenty for people moving around a kitchen.",
    note: `This is analysed frame ${FRAME.n}, ${FRAME.t.toFixed(1)} seconds into the clip.`,
  },
  {
    name: "YOLO detection",
    title: "Two models look at the same frame",
    body: "YOLOv11 finds people and phones. Our custom-trained YOLOv8 finds aprons, gloves, hairnets and masks. Each box comes with a confidence score.",
    note: "The numbers are the model’s confidence from 0 to 1. It isn’t always sure: the cook on the right gets an apron at 0.30, the lowest score we accept.",
  },
  {
    name: "Object tracking",
    title: "Each person keeps a number",
    body: "ByteTrack links a person in one frame to the same person in the next. The dots mark where each worker stood over the last fifteen analysed frames. These two hardly moved, so the dots overlap.",
    note: "Workers are numbers, not names. There is no face recognition.",
  },
  {
    name: "Compliance analysis",
    title: "Match the gear to the person",
    body: "Every item found is matched to the person wearing it. Anything missing from the list, or a phone in hand, counts against that worker.",
    note: "The count must reach ten analysed frames in a row. Both workers here are past it.",
  },
  {
    name: "Alert generation",
    title: "A ticket with evidence",
    body: "The worker’s box turns red, the dashboard count goes up, and the violation is logged with the time and a saved screenshot.",
    note: "Alerts appear in the dashboard and the log. Text message and email alerts aren’t built yet.",
  },
];

export function Mark({ ok, yes, no }: { ok: boolean; yes: string; no: string }) {
  return (
    <span className={`inline-flex items-center gap-1 ${ok ? "text-emerald" : "font-semibold text-alert"}`}>
      {ok ? (
        <Check size={16} strokeWidth={2.5} aria-hidden="true" />
      ) : (
        <X size={16} strokeWidth={3} aria-hidden="true" />
      )}
      <span className="max-sm:sr-only">{ok ? yes : no}</span>
    </span>
  );
}

export function Pipeline() {
  const [active, setActive] = useState(2);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const step = steps[active];
  const ticket = events.find((e) => e.frame === FRAME.n)!;

  const onKey = (e: KeyboardEvent) => {
    const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const next = (active + move + steps.length) % steps.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div className="overflow-x-auto pb-2">
        <div
          role="tablist"
          aria-label="How a frame is processed"
          onKeyDown={onKey}
          className="relative grid min-w-[58rem] grid-cols-6"
        >
          <div className="absolute top-[9px] left-[9px] h-0.5 w-5/6 bg-ink/25" aria-hidden="true">
            <div
              className="h-full bg-emerald transition-[width] duration-300"
              style={{ width: `${(active / 5) * 100}%` }}
            />
          </div>
          {steps.map((s, i) => (
            <button
              key={s.name}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              type="button"
              id={`step-${i}`}
              aria-selected={i === active}
              aria-controls="step-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className="relative pt-8 pr-4 pb-2 text-left whitespace-nowrap"
            >
              <span
                className={`absolute top-0 left-0 h-5 w-5 border-2 transition-colors ${
                  i <= active ? "border-emerald bg-emerald" : "border-steel bg-tile"
                }`}
              />
              <span
                className={`font-semibold ${
                  i === active
                    ? "underline decoration-emerald decoration-2 underline-offset-[6px]"
                    : "text-steel hover:text-ink"
                }`}
              >
                {s.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div
        id="step-panel"
        role="tabpanel"
        aria-labelledby={`step-${active}`}
        className="mt-6 grid gap-x-12 gap-y-8 lg:grid-cols-[1.75fr_1fr]"
      >
        <div className="relative self-start">
          <div className="relative aspect-[848/478] overflow-hidden bg-coal">
            <img
              src="/footage/frame-15.webp"
              alt="One frame of test footage: a cook chopping peppers and another using a phone"
              className="absolute inset-0 h-full w-full"
              width={848}
              height={478}
            />
            {active === 1 && (
              <div className="absolute inset-x-0 bottom-0 bg-coal/85 p-3 sm:p-4" aria-hidden="true">
                <div className="flex items-end gap-[3px]">
                  {Array.from({ length: 41 }, (_, i) => (
                    <span
                      key={i}
                      className={`flex-1 ${
                        i % 5 ? "h-3 bg-white/35" : `h-7 sm:h-9 ${i === 20 ? "bg-emerald-lit" : "bg-white"}`
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
            {active === 2 && <Overlay frame={FRAME} confidence neutral />}
            {active === 3 && (
              <>
                <Overlay frame={FRAME} neutral ppe={false} phones={false} />
                <svg
                  viewBox={`0 0 ${session.width} ${session.height}`}
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  {trail.map((points, k) =>
                    points.map(([x, y], i) => (
                      <circle
                        key={`${k}-${i}`}
                        cx={x}
                        cy={y}
                        r={i === 14 ? 7 : 4}
                        className={i === 14 ? "fill-emerald-lit" : "fill-white"}
                        opacity={0.35 + i * 0.045}
                      />
                    )),
                  )}
                </svg>
              </>
            )}
            {active === 4 && <Overlay frame={FRAME} neutral />}
            {active === 5 && <Overlay frame={FRAME} ppe={false} />}
          </div>
          {active === 4 && (
            <table className="mt-4 w-full text-left text-[0.95rem]">
              <thead>
                <tr className="border-b-2 border-ink">
                  <th scope="col" className="py-2 font-semibold">
                    Worker
                  </th>
                  {ITEMS.map((i) => (
                    <th key={i} scope="col" className="py-2 font-semibold capitalize">
                      {i}
                    </th>
                  ))}
                  <th scope="col" className="py-2 font-semibold">
                    Phone
                  </th>
                  <th scope="col" className="py-2 text-right font-semibold">
                    Frames
                  </th>
                </tr>
              </thead>
              <tbody>
                {FRAME.people.map((p) => (
                  <tr key={p.id} className="border-b border-ink/20">
                    <th scope="row" className="py-2.5 font-semibold">
                      {p.id}
                    </th>
                    {ITEMS.map((i) => (
                      <td key={i}>
                        <Mark ok={!p.missing.includes(i)} yes="Worn" no="Missing" />
                      </td>
                    ))}
                    <td>
                      <Mark ok={!p.phone} yes="None" no="In use" />
                    </td>
                    <td className="nums text-right">{p.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {active === 5 && (
            <div className="absolute -bottom-10 left-4 w-44 drop-shadow-[0_8px_16px_rgb(0_0_0/0.35)] max-sm:static max-sm:mt-4 sm:left-8">
              <Ticket event={ticket} />
            </div>
          )}
        </div>
        <div className="lg:min-h-[24rem]">
          <h3 className="heading text-3xl">{step.title}</h3>
          <p className="mt-4 text-lg">{step.body}</p>
          <p className="mt-5 border-t border-ink/20 pt-5 text-steel">{step.note}</p>
        </div>
      </div>
    </div>
  );
}
