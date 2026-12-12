import raw from "../data/session.json";

/** A real recorded run of app/detector.py. See scripts/record_session.py. */
export type Box = [number, number, number, number];
export type Item = "apron" | "gloves" | "hairnet" | "mask";

export interface Person {
  id: number;
  box: Box;
  conf: number;
  count: number;
  missing: Item[];
  phone: boolean;
}
export interface LogEntry {
  worker: number;
  items: string[];
  evidence: string;
}
export interface Frame {
  n: number;
  t: number;
  people: Person[];
  ppe: { label: Item; box: Box; conf: number }[];
  phones: { box: Box; conf: number }[];
  log: LogEntry[];
}
interface Session {
  width: number;
  height: number;
  fps: number;
  duration: number;
  analysedEvery: number;
  confirmFrames: number;
  frames: Frame[];
}

export const session = raw as unknown as Session;
export const ITEMS: Item[] = ["apron", "gloves", "hairnet", "mask"];

export interface Event extends LogEntry {
  frame: number;
  t: number;
}

/** Confirmed violations, in the order the detector logged them. */
export const events: Event[] = session.frames.flatMap((f) =>
  [...f.log].reverse().map((l) => ({ ...l, frame: f.n, t: f.t })),
);

export type Status = "compliant" | "checking" | "violation";

/** Mirrors the decision in PPEDetector.process_frame. */
export function statusOf(p: Person): Status {
  if (!p.missing.length && !p.phone) return "compliant";
  return p.count >= session.confirmFrames ? "violation" : "checking";
}

export const clock = (t: number) => `0:${t.toFixed(1).padStart(4, "0")}`;

export function frameAt(time: number) {
  let i = 0;
  while (i + 1 < session.frames.length && session.frames[i + 1].t <= time + 0.005) i++;
  return i;
}
