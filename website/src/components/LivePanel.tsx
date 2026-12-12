import { useCallback, useEffect, useRef, useState } from "react";
import { ImageUp, RefreshCw, Square, Video } from "lucide-react";
import { api, apiConfigured, apiLink, type LiveLog, type LiveStats } from "../lib/api";

type Connection = { state: "off" | "checking" | "ready" | "failed"; detail?: string };

export function LivePanel() {
  const [connection, setConnection] = useState<Connection>({ state: apiConfigured ? "checking" : "off" });
  const [source, setSource] = useState("");
  const [picture, setPicture] = useState("");
  const [stats, setStats] = useState<LiveStats | null>(null);
  const [logs, setLogs] = useState<LiveLog[]>([]);
  const [busy, setBusy] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState("");
  const streamingRef = useRef(false);

  const connect = useCallback(async () => {
    if (!apiConfigured) return;
    setConnection({ state: "checking" });
    try {
      const s = await api.status();
      setConnection(
        s.model_loaded
          ? { state: "ready" }
          : { state: "failed", detail: "The server is running, but its detection models are not loaded." },
      );
    } catch {
      setConnection({
        state: "failed",
        detail:
          "The AI backend did not respond. It may be asleep, offline, or not set up to accept this website’s address.",
      });
    }
  }, []);

  useEffect(() => {
    void connect();
  }, [connect]);

  useEffect(() => {
    streamingRef.current = streaming;
    if (!streaming) return;
    const timer = setInterval(() => {
      api.logs().then(
        (r) => {
          setStats(r.stats);
          setLogs(r.logs);
        },
        () => undefined,
      );
    }, 1000);
    return () => clearInterval(timer);
  }, [streaming]);

  // Leaving the page must not keep the backend busy with a video nobody is watching.
  useEffect(
    () => () => {
      if (streamingRef.current) void api.stopVideo().catch(() => undefined);
    },
    [],
  );

  async function run(kind: "image" | "video", file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError("");
    setSource(file.name);
    try {
      if (streaming) await api.stopVideo();
      setStreaming(false);
      if (kind === "image") {
        const r = await api.image(file);
        setPicture(r.image ?? "");
        setStats(r.stats);
        setLogs(r.logs);
      } else {
        await api.uploadVideo(file);
        setPicture(api.streamUrl());
        setStreaming(true);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "The analysis failed.");
    } finally {
      setBusy(false);
    }
  }

  async function stop() {
    setStreaming(false);
    await api.stopVideo().catch(() => undefined);
  }

  if (connection.state !== "ready") {
    return (
      <div className="border border-white/15 bg-coal-2 px-6 py-16 sm:px-12 lg:py-24" aria-live="polite">
        <div className="max-w-xl">
          <h2 className="heading text-3xl">
            {connection.state === "off" && "Live monitoring isn’t connected"}
            {connection.state === "checking" && "Contacting the AI backend"}
            {connection.state === "failed" && "Couldn’t reach the AI backend"}
          </h2>
          <p className="mt-4 text-white/75">
            {connection.state === "off" &&
              "Detection runs on a separate Python server, and this website has no server linked to it at the moment. Demo mode shows the same detector at work on a recorded clip."}
            {connection.state === "checking" && "This can take a few seconds if the server has been idle."}
            {connection.state === "failed" && connection.detail}
          </p>
          {connection.state === "failed" && (
            <button type="button" className="btn btn-light mt-6" onClick={connect}>
              <RefreshCw size={17} aria-hidden="true" /> Try again
            </button>
          )}
        </div>
      </div>
    );
  }

  const picker =
    "btn btn-line !min-h-11 cursor-pointer !py-2 focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-emerald-lit";
  const counts: [string, number | undefined][] = [
    ["People in view", stats?.people],
    ["Compliant", stats?.compliant],
    ["Active violations", stats?.active_violations],
    ["Phones in use", stats?.phone_violations],
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div>
        <div className="grid aspect-video place-items-center overflow-hidden border border-white/15 bg-black">
          {picture ? (
            <img
              src={picture}
              alt="Feed annotated by the detector"
              className="h-full w-full object-contain"
              onError={() => {
                if (!streaming) return;
                setStreaming(false);
                setError("The video stream was interrupted.");
              }}
            />
          ) : (
            <p className="px-6 text-center text-white/65">
              {busy ? "Analysing" : "Choose an image or a video to analyse."}
            </p>
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {(
            [
              ["image", "Analyse an image", ImageUp],
              ["video", "Analyse a video", Video],
            ] as const
          ).map(([kind, label, Icon]) => (
            <label key={kind} className={picker}>
              <Icon size={17} aria-hidden="true" /> {label}
              <input
                type="file"
                accept={`${kind}/*`}
                className="sr-only"
                disabled={busy}
                onChange={(e) => {
                  void run(kind, e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </label>
          ))}
          {streaming && (
            <button type="button" className="btn btn-light !min-h-11 !py-2" onClick={stop}>
              <Square size={15} aria-hidden="true" /> Stop
            </button>
          )}
          <span className="text-sm text-white/65" aria-live="polite">
            {busy ? `Sending ${source}` : source}
          </span>
        </div>
        <p className="mt-4 max-w-2xl text-sm text-white/65">
          Files you choose are sent to the PurezaWala AI server, which may keep screenshots of violations. Only upload
          footage you have permission to share.
        </p>
        {error && (
          <p role="alert" className="mt-3 text-alert-lit">
            {error}
          </p>
        )}
      </div>
      <div>
        <dl className="border-t border-white/20">
          {counts.map(([label, value]) => (
            <div key={label} className="flex items-baseline justify-between border-b border-white/20 py-3">
              <dt className="text-white/75">{label}</dt>
              <dd className="nums text-2xl font-semibold">{value ?? "–"}</dd>
            </div>
          ))}
        </dl>
        <h2 className="mt-6 text-lg font-semibold">Violation log</h2>
        {logs.length === 0 ? (
          <p className="mt-2 text-white/65">Nothing logged yet.</p>
        ) : (
          <ul className="mt-2 max-h-72 overflow-y-auto" tabIndex={0} aria-label="Violation log">
            {logs.map((l, i) => (
              <li key={`${l.time}-${i}`} className="border-b border-white/15 py-2.5 text-sm">
                <span className="nums text-white/65">{l.time.split(" ")[1]}</span>{" "}
                <span className="font-semibold">Worker {l.worker_id}</span>: {l.violation_type}
                {l.evidence && (
                  <>
                    {" "}
                    (
                    <a className="link" href={apiLink(l.evidence)} target="_blank" rel="noreferrer">
                      evidence
                    </a>
                    )
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
