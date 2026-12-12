import { useState, type ReactNode } from "react";
import { Check, Pause, Play, RotateCcw, X } from "lucide-react";
import { Cta } from "../components/Cta";
import { LivePanel } from "../components/LivePanel";
import { Overlay, tone } from "../components/Overlay";
import { Stage } from "../components/Stage";
import { clock, events, ITEMS, session, statusOf, type Event } from "../lib/session";
import { useReplay } from "../lib/useReplay";

const total = session.frames.length;

/** In how many analysed frames was each problem seen? Counted from the recording. */
const summary = [
  ...ITEMS.map((item) => ({
    label: `No ${item}`,
    frames: session.frames.filter((f) => f.people.some((p) => p.missing.includes(item))).length,
  })),
  { label: "Phone in use", frames: session.frames.filter((f) => f.people.some((p) => p.phone)).length },
].sort((a, b) => b.frames - a.frames);

function Panel({ title, aside, children }: { title: string; aside?: string; children: ReactNode }) {
  return (
    <section className="min-w-0 border border-white/15 bg-coal-2">
      <div className="flex items-baseline justify-between gap-4 border-b border-white/15 p-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        {aside && <p className="nums text-sm text-white/70">{aside}</p>}
      </div>
      {children}
    </section>
  );
}

function Recorded() {
  const replay = useReplay({ loop: false });
  const { frame, index, furthest, playing, play, pause, seek } = replay;
  const [layers, setLayers] = useState({ people: true, ppe: true, phones: true });
  const [picked, setPicked] = useState<Event | null>(null);

  const logged = events.filter((e) => e.frame <= session.frames[furthest].n).reverse();
  const shown = picked ?? logged[0];
  const count = (s: string) => frame.people.filter((p) => statusOf(p) === s).length;
  const tiles: [string, number, string][] = [
    ["In view", frame.people.length, ""],
    ["Compliant", count("compliant"), ""],
    ["Violations", count("violation"), count("violation") ? "text-alert-lit" : ""],
  ];
  const camera: [string, string][] = [
    ["Source", `Recording, ${playing ? "playing" : "paused"}`],
    ["Picture", `${session.width} × ${session.height}, ${session.fps} fps`],
    ["Analysed", `1 frame in ${session.analysedEvery}`],
  ];

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="min-w-0">
          <Stage replay={replay}>
            <Overlay frame={frame} {...layers} />
          </Stage>
          <div className="border border-t-0 border-white/15 bg-coal-2 p-4">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  if (playing) return pause();
                  setPicked(null);
                  play();
                }}
                aria-label={playing ? "Pause" : "Play"}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-[4px] bg-white text-coal hover:bg-emerald-lit"
              >
                {playing ? <Pause size={19} /> : index === total - 1 ? <RotateCcw size={19} /> : <Play size={19} />}
              </button>
              <div className="relative min-w-0 flex-1 pt-3">
                <div className="pointer-events-none absolute inset-x-2 top-0 h-3" aria-hidden="true">
                  {events.map((e) => (
                    <span
                      key={e.evidence}
                      className="absolute h-2.5 w-[3px] bg-alert-lit"
                      style={{ left: `${((e.frame - 1) / (total - 1)) * 100}%` }}
                    />
                  ))}
                </div>
                <input
                  type="range"
                  min={0}
                  max={total - 1}
                  value={index}
                  onChange={(e) => {
                    pause();
                    seek(Number(e.target.value));
                  }}
                  aria-label="Position in the recording"
                  aria-valuetext={`${frame.t.toFixed(1)} seconds`}
                  className="block h-6 w-full accent-emerald-lit"
                />
              </div>
              <p className="nums w-[5.75rem] shrink-0 text-right text-sm leading-snug text-white/75">
                {clock(frame.t)}
                <br />
                frame {frame.n}/{total}
              </p>
            </div>
            <fieldset className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
              <legend className="sr-only">Boxes to show</legend>
              {(
                [
                  ["people", "People"],
                  ["ppe", "Protective wear"],
                  ["phones", "Phones"],
                ] as const
              ).map(([key, label]) => (
                <label key={key} className="flex min-h-9 cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={layers[key]}
                    onChange={() => setLayers((l) => ({ ...l, [key]: !l[key] }))}
                    className="h-4 w-4 accent-emerald-lit"
                  />
                  {label}
                </label>
              ))}
              <span className="flex items-center gap-2 text-white/65">
                <span className="h-2.5 w-[3px] bg-alert-lit" /> New ticket
              </span>
            </fieldset>
          </div>
        </div>

        <aside aria-label="Current status">
          <dl className="grid grid-cols-3 border border-white/15">
            {tiles.map(([label, value, colour]) => (
              <div key={label} className="border-l border-white/15 p-3.5 first:border-l-0">
                <dt className="text-sm text-white/70">{label}</dt>
                <dd className={`nums mt-1 text-3xl font-semibold ${colour}`}>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-3 space-y-3 lg:min-h-[20.5rem]">
            {frame.people.map((p) => {
              const status = statusOf(p);
              return (
                <div key={p.id} className="border border-white/15 bg-coal-2 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-lg font-semibold">Worker {p.id}</h2>
                    <span className={`nums px-2 py-0.5 text-sm font-semibold ${tone[status].fill}`}>
                      {status === "checking" && `Checking ${p.count}/${session.confirmFrames}`}
                      {status === "violation" && "Violation"}
                      {status === "compliant" && "Compliant"}
                    </span>
                  </div>
                  <ul className="mt-3 grid grid-cols-2 gap-y-1.5 text-[0.95rem]">
                    {ITEMS.map((item) => {
                      const worn = !p.missing.includes(item);
                      return (
                        <li
                          key={item}
                          className={`flex items-center gap-2 ${worn ? "text-white/80" : "font-semibold text-alert-lit"}`}
                        >
                          {worn ? (
                            <Check size={16} className="text-emerald-lit" aria-hidden="true" />
                          ) : (
                            <X size={16} strokeWidth={3} aria-hidden="true" />
                          )}
                          {worn ? item[0].toUpperCase() + item.slice(1) : `No ${item}`}
                        </li>
                      );
                    })}
                    {p.phone && (
                      <li className="flex items-center gap-2 font-semibold text-alert-lit">
                        <X size={16} strokeWidth={3} aria-hidden="true" /> Phone in use
                      </li>
                    )}
                  </ul>
                </div>
              );
            })}
          </div>
          <Panel title="CAM 1">
            <dl className="px-4 text-[0.95rem]">
              {camera.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-b border-white/10 py-2 last:border-0">
                  <dt className="text-white/70">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </Panel>
        </aside>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Panel title="Violation log" aside={`${logged.length} of ${events.length} tickets so far`}>
          <div className="h-[27.5rem] overflow-y-auto" tabIndex={0} role="region" aria-label="Violation log entries">
            {logged.length === 0 ? (
              <p className="p-4 text-white/70">Nothing confirmed yet. The first tickets arrive about two seconds in.</p>
            ) : (
              <ul>
                {logged.map((e) => (
                  <li key={e.evidence}>
                    <button
                      type="button"
                      aria-pressed={shown === e}
                      onClick={() => {
                        setPicked(e);
                        pause();
                        seek(e.frame - 1);
                      }}
                      className={`grid w-full grid-cols-[4rem_5.25rem_1fr] gap-3 border-b border-white/10 px-4 py-3 text-left text-[0.95rem] hover:bg-coal-3 ${
                        shown === e ? "bg-coal-3" : ""
                      }`}
                    >
                      <span className="nums text-white/70">{clock(e.t)}</span>
                      <span className="font-semibold">Worker {e.worker}</span>
                      <span className="text-white/85">{e.items.join(", ")}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Panel>
        <Panel title="Evidence">
          <div className="min-h-[16rem] p-4">
            {shown ? (
              <>
                <img
                  src={`/footage/${shown.evidence}`}
                  alt={`Saved screenshot of worker ${shown.worker}: ${shown.items.join(", ")}`}
                  width={848}
                  height={478}
                  className="w-full bg-coal"
                />
                <p className="mt-3 font-semibold">
                  Worker {shown.worker} at {clock(shown.t)}
                </p>
                <p className="text-white/75">{shown.items.join(", ")}</p>
                <p className="mt-3 text-sm text-white/65">
                  The screenshot our software saved when it confirmed this ticket.
                </p>
              </>
            ) : (
              <p className="text-white/70">Each confirmed ticket saves a screenshot, which appears here.</p>
            )}
          </div>
        </Panel>
      </div>

      <div className="mt-6">
        <Panel title="How often each problem appeared">
          <ul className="grid gap-x-12 gap-y-3 p-4 lg:grid-cols-2">
            {summary.map((s) => (
              <li key={s.label} className="grid grid-cols-[7.5rem_1fr_2.5rem] items-center gap-3">
                <span className="text-[0.95rem]">{s.label}</span>
                <span className="h-4 bg-white/10" aria-hidden="true">
                  <span className="block h-full bg-alert-lit" style={{ width: `${(s.frames / total) * 100}%` }} />
                </span>
                <span className="nums text-right font-semibold">{s.frames}</span>
              </li>
            ))}
          </ul>
          <p className="border-t border-white/15 p-4 text-sm text-white/70">
            Analysed frames, out of {total}, in which at least one worker had the problem. Counted over the whole
            recording, model mistakes included.
          </p>
        </Panel>
      </div>
    </>
  );
}

export function Demo() {
  const [mode, setMode] = useState<"recorded" | "live">("recorded");
  return (
    <>
      <div className="bg-coal text-white">
        <div className="wrap pt-10 pb-20 lg:pt-12 lg:pb-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h1 className="heading text-[clamp(2.1rem,4.4vw,3.5rem)]">Monitoring demo</h1>
              <p className="mt-3 max-w-2xl text-white/75">
                {mode === "recorded"
                  ? "A recording, not a live kitchen. The footage is AI-generated; the boxes, worker numbers, log and screenshots are unedited output from our detector."
                  : "Live mode sends footage to the PurezaWala AI server and shows what comes back."}
              </p>
            </div>
            <div role="group" aria-label="Mode" className="grid grid-cols-2 border border-white/30">
              {(
                [
                  ["recorded", "Demo mode"],
                  ["live", "Live monitoring"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={mode === key}
                  onClick={() => setMode(key)}
                  className={`min-h-11 px-5 font-semibold ${
                    mode === key ? "bg-white text-coal" : "text-white/80 hover:bg-white/10"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-8">{mode === "recorded" ? <Recorded /> : <LivePanel />}</div>
        </div>
      </div>
      <Cta title="Now picture it over your line." next={["/product", "See how it works"]}>
        Tell us about your kitchen and we’ll talk through what a camera there could check.
      </Cta>
    </>
  );
}
