interface NodeProps {
  x: number;
  y: number;
  w?: number;
  title: string;
  lines: string[];
  strong?: boolean;
}

const H = 96;

function Node({ x, y, w = 160, title, lines, strong }: NodeProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width={w}
        height={H}
        className={strong ? "fill-emerald-lit" : "fill-forest-2 stroke-sage"}
        strokeWidth={strong ? 0 : 1.5}
      />
      <text x={14} y={30} className={`text-[17px] font-semibold ${strong ? "fill-forest" : "fill-white"}`}>
        {title}
      </text>
      {lines.map((l, i) => (
        <text key={l} x={14} y={54 + i * 19} className={`text-[14.5px] ${strong ? "fill-forest" : "fill-sage"}`}>
          {l}
        </text>
      ))}
    </g>
  );
}

/** Data flow of app/main.py and app/detector.py. */
export function Architecture() {
  return (
    <div className="overflow-x-auto pb-3" tabIndex={0} role="region" aria-label="System architecture diagram">
      <svg
        viewBox="-1 18 1173 492"
        className="block w-full min-w-[58rem]"
        role="img"
        aria-labelledby="arch-title arch-desc"
      >
        <title id="arch-title">PurezaWala system architecture</title>
        <desc id="arch-desc">
          Video is decoded by OpenCV. Each analysed frame goes to two models in parallel: YOLOv11 for people and phones,
          followed by ByteTrack, and a custom YOLOv8 for protective wear. Results are matched per person, counted over
          ten frames, then logged with a screenshot. A FastAPI server sends annotated video and the log to the
          dashboard.
        </desc>
        <defs>
          <marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
            <path d="M0 0 10 5 0 10z" className="fill-sage" />
          </marker>
        </defs>
        <g fill="none" className="stroke-sage" strokeWidth="2" markerEnd="url(#tip)">
          <path d="M160 168h34" />
          <path d="M356 168h24V68h24" />
          <path d="M380 168v100h24" />
          <path d="M566 68h36" />
          <path d="M764 68h24v100h24" />
          <path d="M764 268h24V168h24" />
          <path d="M974 168h34" />
          <path d="M1089 216v80" />
          <path d="M1008 344H892v68" />
          <path d="M812 460H564" />
          <path d="M404 460H164" />
        </g>
        <Node x={0} y={120} title="Video input" lines={["File, still image", "or webcam"]} />
        <Node x={196} y={120} title="OpenCV" lines={["Decodes video,", "keeps 1 frame in 5"]} />
        <Node x={406} y={20} title="YOLOv11" lines={["People and phones,", "pretrained"]} />
        <Node x={604} y={20} title="ByteTrack" lines={["A lasting number", "for each person"]} />
        <Node
          x={406}
          y={220}
          w={358}
          title="YOLOv8, trained on kitchen protective wear"
          lines={["Apron, gloves, hairnet, mask"]}
        />
        <Node x={814} y={120} title="Match" lines={["Which item is on", "which person?"]} />
        <Node x={1010} y={120} title="Count" lines={["Ten frames in a", "row to confirm"]} />
        <Node x={1010} y={298} title="Ticket" lines={["Time, worker, items", "and a screenshot"]} strong />
        <Node x={814} y={412} title="Output" lines={["Annotated video", "and log entries"]} />
        <Node x={406} y={412} title="FastAPI server" lines={["Streams the video,", "serves the log"]} />
        <Node x={0} y={412} title="Dashboard" lines={["Alerts, counts and", "CSV download"]} />
      </svg>
    </div>
  );
}
