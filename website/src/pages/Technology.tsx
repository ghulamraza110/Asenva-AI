import { ArrowUpRight } from "lucide-react";
import { Architecture } from "../components/Architecture";
import { Cta } from "../components/Cta";
import { site } from "../site";

const stack: [string, string][] = [
  [
    "YOLOv8, custom-trained",
    "The model that recognises kitchen protective wear. It was trained on four things only: aprons, gloves, hairnets and masks. At 43.6 million parameters it’s one of the larger YOLOv8 sizes, which favour accuracy over speed.",
  ],
  [
    "YOLOv11, pretrained",
    "A small, fast, general model that already knows what people and mobile phones look like. We use it as it comes and ignore everything else it can see.",
  ],
  [
    "ByteTrack",
    "Connects detections from frame to frame. Without it, the same cook would be a new person in every picture, and counting to ten would mean nothing.",
  ],
  [
    "OpenCV",
    "Opens the video, pulls out frames, and draws the boxes and labels you see on the feed and in the screenshots.",
  ],
  [
    "PyTorch",
    "The engine both models run on. It uses a graphics card when there is one and the main processor when there isn’t.",
  ],
  [
    "Python and FastAPI",
    "Python holds the pipeline together. FastAPI turns it into a server that a dashboard, or this website, can talk to.",
  ],
];

/** Defaults read from app/detector.py, app/main.py and .env.example. */
const settings: [string, string, string][] = [
  ["Frames analysed", "1 in 5", "Higher is faster, lower is smoother"],
  ["Frames to confirm", "10 in a row", "Filters out a glove hidden for a moment"],
  ["Input size", "640 px", "Frames are scaled to this before detection"],
  ["Protective wear confidence", "0.30", "Weaker detections are dropped"],
  ["Person confidence", "0.20", "Kept low so people in the background count"],
  ["Screenshots per session", "Up to 10", "Keeps storage under control"],
];

const misses = [
  {
    src: "miss-mask",
    alt: "A chef speaking to camera with no mask. The detector has drawn a green box labelled mask on his bare face.",
    title: "A bare face, read as a mask",
    body: "The main cook has no mask, but the model drew one. Gloves and hairnet were flagged correctly; the missing mask wasn’t.",
  },
  {
    src: "miss-hairnet",
    alt: "A cook with uncovered hair in a bun. The detector has drawn a green box over the hair as if it were a hairnet.",
    title: "Tied-back hair, read as a hairnet",
    body: "Dark hair in a tight bun looks a lot like a covered head. It was counted as a hairnet, so the ticket left that out.",
  },
];

export function Technology() {
  return (
    <>
      <section className="bg-forest text-white">
        <div className="wrap pt-12 pb-20 lg:pt-20 lg:pb-28">
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[1.6fr_1fr]">
            <h1 className="display max-w-[13ch] text-[clamp(2.75rem,6.4vw,5.75rem)]">
              Simple rules on top of good vision.
            </h1>
            <p className="max-w-md self-end text-lg text-white/80">
              The models only say what is in the picture. Whether it breaks a hygiene rule is decided by a few lines of
              plain logic that anyone on the team can read, question and change.
            </p>
          </div>
          <div className="mt-16 lg:mt-20">
            <Architecture />
          </div>
        </div>
      </section>

      <section className="wrap py-24 lg:py-32">
        <h2 className="heading max-w-[16ch] text-[clamp(2rem,4.2vw,3.5rem)]">What each part does</h2>
        <dl className="mt-12">
          {stack.map(([name, text]) => (
            <div
              key={name}
              className="grid gap-x-12 gap-y-3 border-t border-line py-7 last:border-b lg:grid-cols-[1fr_1.5fr] lg:py-9"
            >
              <dt className="heading text-2xl lg:text-3xl">{name}</dt>
              <dd className="max-w-2xl text-lg">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-tile">
        <div className="wrap grid gap-x-16 gap-y-10 py-24 lg:grid-cols-[1fr_1.6fr] lg:py-28">
          <div>
            <h2 className="heading max-w-[12ch] text-[clamp(2rem,4.2vw,3.5rem)]">The settings we run</h2>
            <p className="mt-6 max-w-md text-lg">
              These are the defaults in the source code, and the ones behind the recorded session on this site. All of
              them can be changed without touching the models.
            </p>
            <p className="mt-5 max-w-md text-steel">
              Our recording was made without a graphics card, at about one second per analysed frame. Keeping pace with
              a live camera calls for a GPU.
            </p>
          </div>
          <table className="w-full self-start text-left">
            <thead className="sr-only">
              <tr>
                <th scope="col">Setting</th>
                <th scope="col">Default</th>
                <th scope="col">Effect</th>
              </tr>
            </thead>
            <tbody>
              {settings.map(([name, value, why]) => (
                <tr key={name} className="border-t border-ink/20 align-baseline last:border-b">
                  <th scope="row" className="py-5 pr-4 font-normal">
                    {name}
                    <span className="block text-[0.95rem] text-steel sm:hidden">{why}</span>
                  </th>
                  <td className="nums py-5 pr-4 text-xl font-semibold whitespace-nowrap">{value}</td>
                  <td className="py-5 text-steel max-sm:hidden">{why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="wrap py-24 lg:py-32">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[1.4fr_1fr]">
          <h2 className="heading max-w-[16ch] text-[clamp(2rem,4.2vw,3.5rem)]">Where it still gets it wrong</h2>
          <p className="max-w-lg self-end text-lg">
            This is an early model and it makes mistakes. Two from our own tests are below. It’s why every ticket comes
            with a picture, and why a person should have the last word.
          </p>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2">
          {misses.map((m) => (
            <figure key={m.src}>
              <img
                src={`/footage/${m.src}.webp`}
                alt={m.alt}
                width={1280}
                height={720}
                loading="lazy"
                className="w-full bg-tile"
              />
              <figcaption className="mt-4">
                <h3 className="text-xl font-semibold">{m.title}</h3>
                <p className="mt-1.5 max-w-lg text-steel">{m.body}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-coal text-white">
        <div className="wrap grid gap-x-16 gap-y-12 py-24 md:grid-cols-2">
          <div>
            <h2 className="heading text-[clamp(1.8rem,3vw,2.6rem)]">Workers are numbers, not names</h2>
            <p className="mt-5 max-w-lg text-lg text-white/75">
              There is no face recognition anywhere in the pipeline. A number isn’t linked to a person’s identity, and
              someone who leaves the picture and comes back may get a new one. Screenshots do show people, so they need
              the same care as any CCTV footage.
            </p>
          </div>
          <div>
            <h2 className="heading text-[clamp(1.8rem,3vw,2.6rem)]">Read the code</h2>
            <p className="mt-5 max-w-lg text-lg text-white/75">
              The detection rules, the server and the dashboard are on GitHub. The trained weights are kept out of the
              public repository.
            </p>
            <a
              href={site.repo}
              target="_blank"
              rel="noreferrer"
              className="link mt-6 inline-flex items-center gap-1.5 font-semibold"
            >
              Open the repository <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <Cta title="Questions about how it works? Ask.">
        We’re glad to go through the pipeline, the test results and the open problems with anyone evaluating it.
      </Cta>
    </>
  );
}
