import type { CSSProperties } from "react";
import { session, statusOf, type Box, type Frame, type Person } from "../lib/session";

const place = ([x1, y1, x2, y2]: Box): CSSProperties => ({
  left: `${(x1 / session.width) * 100}%`,
  top: `${(Math.max(0, y1) / session.height) * 100}%`,
  width: `${((x2 - x1) / session.width) * 100}%`,
  height: `${((Math.min(session.height, y2) - Math.max(0, y1)) / session.height) * 100}%`,
});

export const tone = {
  compliant: { border: "border-emerald-lit", fill: "bg-emerald-lit text-forest" },
  checking: { border: "border-check", fill: "bg-check text-ink" },
  violation: { border: "border-alert", fill: "bg-alert text-white" },
} as const;

export function problems(p: Person) {
  return [...p.missing.map((m) => `no ${m}`), ...(p.phone ? ["phone"] : [])];
}

interface Props {
  frame: Frame;
  ppe?: boolean;
  people?: boolean;
  phones?: boolean;
  confidence?: boolean;
  /** Plain boxes and IDs, without the compliance decision. */
  neutral?: boolean;
}

/** Draws the detector’s recorded boxes over the footage. */
export function Overlay({ frame, ppe = true, people = true, phones = true, confidence, neutral }: Props) {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden text-[0.6875rem] leading-none font-semibold sm:text-xs"
      aria-hidden="true"
    >
      {ppe &&
        frame.ppe.map((d, i) => (
          <div key={i} className="absolute border-[1.5px] border-emerald-lit" style={place(d.box)}>
            <span className="absolute top-0 left-0 bg-forest/80 px-1 py-[3px] whitespace-nowrap text-emerald-lit max-sm:hidden">
              {d.label}
              {confidence && <span className="nums"> {d.conf.toFixed(2)}</span>}
            </span>
          </div>
        ))}
      {phones &&
        frame.phones.map((d, i) => (
          <div key={i} className="absolute border-[1.5px] border-alert-lit" style={place(d.box)}>
            <span className="absolute bottom-full left-0 bg-coal/80 px-1 py-[3px] whitespace-nowrap text-alert-lit">
              phone{confidence && <span className="nums"> {d.conf.toFixed(2)}</span>}
            </span>
          </div>
        ))}
      {people &&
        frame.people.map((p) => {
          const status = statusOf(p);
          const t = neutral ? { border: "border-white", fill: "bg-white text-ink" } : tone[status];
          const inside = p.box[1] < 40;
          const right = p.box[0] > session.width * 0.6;
          return (
            <div key={p.id} className={`absolute border-2 ${t.border}`} style={place(p.box)}>
              <span
                className={`absolute ${inside ? "top-0" : "bottom-full"} ${right ? "-right-0.5" : "-left-0.5"} ${t.fill} px-1.5 py-1 whitespace-nowrap`}
              >
                Worker {p.id}
                {confidence && <span className="nums"> {p.conf.toFixed(2)}</span>}
                {!neutral && status === "checking" && (
                  <span className="nums">
                    {" "}
                    checking {p.count}/{session.confirmFrames}
                  </span>
                )}
                {!neutral && status === "compliant" && " compliant"}
                {!neutral && status === "violation" && (
                  <span className="font-medium max-sm:hidden"> {problems(p).join(", ")}</span>
                )}
              </span>
            </div>
          );
        })}
    </div>
  );
}
