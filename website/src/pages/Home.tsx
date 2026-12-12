import { Link } from "react-router";
import { ArrowRight, Pause, Play } from "lucide-react";
import { Cta } from "../components/Cta";
import { Overlay } from "../components/Overlay";
import { Photo } from "../components/Photo";
import { Stage } from "../components/Stage";
import { TicketRail } from "../components/TicketRail";
import { industries } from "../data/industries";
import { session } from "../lib/session";
import { useReplay } from "../lib/useReplay";

const checks = [
  { key: "hairnet", name: "Hairnet", alt: "Detected hairnet under a chef’s hat, outlined in green" },
  { key: "mask", name: "Mask", alt: "Detected face mask, outlined in green" },
  { key: "apron", name: "Apron", alt: "Detected apron area on a cook, outlined in green" },
  { key: "gloves", name: "Gloves", alt: "Detected blue gloves, outlined in green" },
  { key: "phone", name: "Phone in use", alt: "Detected phone in a cook’s hands, outlined in red" },
];

const compare = [
  ["When it looks", "When someone is free to walk the line", "For as long as the video runs"],
  ["What it checks", "Whatever the checker remembers to look for", "The same five things, for every person in view"],
  ["What you keep", "A ticked form", "Time, worker number, what was missing, and a screenshot"],
  ["What it can’t do", "Be in the kitchen all shift", "Judge taste, temperature or cleaning. You still need people"],
];

export function Home() {
  const replay = useReplay();
  const { frame, furthest } = replay;

  return (
    <>
      <section className="bg-forest text-white">
        <div className="wrap pt-10 lg:pt-12">
          <h1 className="display text-[clamp(2.75rem,5.6vw,5.1rem)] max-lg:max-w-[14ch]">
            The future of kitchen hygiene <br className="max-lg:hidden" />
            is intelligent.
          </h1>
          <div className="mt-8 grid gap-x-10 gap-y-9 lg:mt-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
            <div className="flex flex-col justify-between gap-8">
              <div>
                <p className="max-w-md text-lg text-white/80">
                  PurezaWala watches kitchen video so your team doesn’t have to. When someone is missing an apron,
                  gloves, a hairnet or a mask, or is on their phone, it writes the ticket.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link to="/technology" className="btn btn-light">
                    Explore our technology
                  </Link>
                  <Link to="/contact" className="btn btn-line">
                    Request a demo
                  </Link>
                </div>
              </div>
              <p className="max-w-sm text-sm text-white/60 max-lg:hidden">
                This is a recorded test. The kitchen footage is AI-generated; every box, ID and ticket is what our
                detector returned when we ran it.
              </p>
            </div>
            <div className="relative lg:-mr-[max(0px,calc((100vw-84rem)/2))]">
              <Stage replay={replay}>
                <Overlay frame={frame} />
              </Stage>
              <button
                type="button"
                onClick={replay.playing ? replay.pause : replay.play}
                className="absolute right-3 bottom-3 grid h-11 w-11 place-items-center rounded-[4px] bg-coal/80 text-white hover:bg-coal"
                aria-label={replay.playing ? "Pause the clip" : "Play the clip"}
              >
                {replay.playing ? <Pause size={18} /> : <Play size={18} />}
              </button>
            </div>
            <p className="text-sm text-white/60 lg:hidden">
              This is a recorded test. The kitchen footage is AI-generated; every box, ID and ticket is what our
              detector returned when we ran it.
            </p>
          </div>
        </div>
        <div className="mt-8 bg-[linear-gradient(var(--color-forest)_6.5rem,var(--color-paper)_6.5rem)] lg:mt-9">
          <TicketRail upTo={session.frames[furthest].n} />
        </div>
      </section>

      <section className="wrap pt-14 pb-24 lg:pt-20 lg:pb-32">
        <h2 className="heading max-w-[22ch] text-[clamp(2rem,4.2vw,3.5rem)]">
          Four things every cook should be wearing. One thing nobody should be holding.
        </h2>
        <ul className="mt-12 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-5">
          {checks.map((c) => (
            <li key={c.key} className="last:max-md:col-span-2">
              <img
                src={`/footage/check-${c.key}.webp`}
                alt={c.alt}
                width={560}
                height={700}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover max-md:[li:last-child_&]:aspect-[8/5]"
              />
              <p className="mt-3 text-lg font-semibold">{c.name}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-steel">
          These are details from saved evidence frames, with the detector’s own markings left on.
        </p>
      </section>

      <section className="bg-tile">
        <div className="wrap py-24 lg:py-32">
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[1.4fr_1fr]">
            <h2 className="heading max-w-[18ch] text-[clamp(2rem,4.2vw,3.5rem)]">
              It counts to ten before it says anything.
            </h2>
            <p className="max-w-lg self-end text-lg">
              A hand behind a pot isn’t a missing glove. A violation has to hold for ten analysed frames in a row, about
              two seconds of video, before it’s confirmed and logged.
            </p>
          </div>
          <div
            className="mt-12 overflow-x-auto pb-3"
            tabIndex={0}
            role="img"
            aria-label="Ten consecutive frames of the same cook. The first nine are marked as checking, the tenth as a confirmed violation."
          >
            <ol className="grid min-w-[56rem] grid-cols-10 gap-1.5">
              {Array.from({ length: 10 }, (_, i) => (
                <li key={i}>
                  <div
                    className={`aspect-[2/3] border-[3px] bg-[length:1000%_100%] ${i === 9 ? "border-alert" : "border-check"}`}
                    style={{
                      backgroundImage: "url(/footage/ten-frames.webp)",
                      backgroundPosition: `${(i / 9) * 100}% 0`,
                    }}
                  />
                  <p className={`nums mt-2 text-sm font-semibold ${i === 9 ? "text-alert" : "text-steel"}`}>
                    {i === 9 ? "Confirmed" : `${i + 1} of 10`}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-14 grid gap-x-12 gap-y-10 border-t border-ink/20 pt-10 md:grid-cols-3">
            <div>
              <h3 className="text-xl font-semibold">Feed it video</h3>
              <p className="mt-2 text-steel">
                A recorded clip, a still image or a webcam. One frame in five is analysed, which keeps it quick.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold">It follows each person</h3>
              <p className="mt-2 text-steel">
                Everyone in view gets a number and keeps it as they move, so the count belongs to one worker.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold">You get the ticket</h3>
              <p className="mt-2 text-steel">
                The dashboard flags it and logs the time, the worker and what was missing, with a screenshot.
              </p>
            </div>
          </div>
          <Link to="/product" className="link mt-10 inline-flex items-center gap-2 font-semibold">
            Walk through one frame, step by step <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section>
        <div className="relative">
          <Photo
            name="line"
            alt="Cooks in masks and caps working a busy restaurant line"
            className="h-[26rem] w-full object-[50%_60%] lg:h-[38rem]"
          />
        </div>
        <div className="wrap py-20 lg:py-28">
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[1.4fr_1fr]">
            <h2 className="heading max-w-[17ch] text-[clamp(2rem,4.2vw,3.5rem)]">
              An inspection sees an hour. A camera sees the shift.
            </h2>
            <p className="max-w-lg self-end text-lg">
              Unsafe food makes around 866 million people ill each year and kills 1.5 million,{" "}
              <a
                className="link"
                href="https://www.who.int/news/item/04-06-2026-unsafe-food-causes-866-million-illnesses-and-1.5-million-deaths-annually--young-children-at-highest-risk"
                target="_blank"
                rel="noreferrer"
              >
                the World Health Organization estimates
              </a>
              . Protective wear is one of the simplest defences, and one of the first to slip in a rush.
            </p>
          </div>
          <div className="mt-14 hidden md:block">
            <table className="w-full table-fixed text-left">
              <thead>
                <tr className="border-b-2 border-ink align-bottom">
                  <td className="w-[22%]" />
                  <th scope="col" className="py-4 pr-8 text-lg font-semibold text-steel">
                    Walk-round checks
                  </th>
                  <th scope="col" className="py-4 text-lg font-semibold">
                    With PurezaWala
                  </th>
                </tr>
              </thead>
              <tbody>
                {compare.map(([label, before, after]) => (
                  <tr key={label} className="border-b border-line align-top">
                    <th scope="row" className="py-5 pr-8 font-semibold">
                      {label}
                    </th>
                    <td className="py-5 pr-8 text-steel">{before}</td>
                    <td className="py-5">{after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <dl className="mt-12 md:hidden">
            {compare.map(([label, before, after]) => (
              <div key={label} className="border-t border-line py-5">
                <dt className="text-lg font-semibold">{label}</dt>
                <dd className="mt-2 text-steel">
                  <span className="font-semibold">Walk-round:</span> {before}
                </dd>
                <dd className="mt-1">
                  <span className="font-semibold">PurezaWala:</span> {after}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-coal text-white">
        <div className="wrap grid gap-x-16 gap-y-12 py-24 lg:grid-cols-[1fr_1.15fr] lg:py-32">
          <div>
            <h2 className="heading max-w-[14ch] text-[clamp(2rem,4.2vw,3.5rem)]">
              Two models, one tracker, one rulebook.
            </h2>
            <p className="mt-6 max-w-md text-lg text-white/75">
              One network finds people and phones. A second, trained on kitchen protective wear, finds what they have
              on. Plain rules decide the rest, so every ticket can be explained.
            </p>
            <Link to="/technology" className="link mt-8 inline-flex items-center gap-2 font-semibold">
              See the architecture <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <dl className="border-t border-white/20">
            {[
              ["YOLOv8, custom-trained", "Apron, gloves, hairnet, mask"],
              ["YOLOv11, pretrained", "People and mobile phones"],
              ["ByteTrack", "A steady number for each worker"],
              ["OpenCV and PyTorch", "Reading video, running the models"],
            ].map(([tech, role]) => (
              <div key={tech} className="grid gap-x-6 gap-y-1 border-b border-white/20 py-5 sm:grid-cols-2">
                <dt className="text-lg font-semibold">{tech}</dt>
                <dd className="text-white/70">{role}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap py-24 lg:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="heading max-w-[18ch] text-[clamp(2rem,4.2vw,3.5rem)]">
            Anywhere food is made for someone else.
          </h2>
          <Link to="/industries" className="link inline-flex items-center gap-2 font-semibold">
            All industries <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-12">
          {industries.map((item, i) => (
            <li
              key={item.id}
              className={
                ["lg:col-span-5", "lg:col-span-4", "lg:col-span-3", "lg:col-span-3", "lg:col-span-4", "lg:col-span-5"][
                  i
                ]
              }
            >
              <Link to={`/industries#${item.id}`} className="group block">
                <Photo
                  name={item.photo}
                  alt=""
                  sizes="(min-width: 64rem) 40vw, 50vw"
                  className="h-44 w-full sm:h-64 lg:h-80"
                />
                <span className="mt-3 block text-lg font-semibold group-hover:underline group-hover:underline-offset-4">
                  {item.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Cta title="Show us your kitchen. We’ll show you what it sees.">
        PurezaWala is in active development. We’re looking for kitchens willing to look at it with us and say what’s
        missing.
      </Cta>
    </>
  );
}
