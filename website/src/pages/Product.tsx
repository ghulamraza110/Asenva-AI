import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { Cta } from "../components/Cta";
import { Pipeline } from "../components/Pipeline";
import { clock, events } from "../lib/session";

/** Confirmed against app/detector.py and app/main.py. Keep it that way. */
const now = [
  "Video files, still images and webcam input",
  "Detection of aprons, gloves, hairnets, masks and phones",
  "A tracked number for each worker",
  "Ten-frame confirmation before anything is logged",
  "On-screen alerts and running counts",
  "Violation log with screenshots and CSV export",
];
const later = [
  "Direct connection to CCTV network streams",
  "Several cameras at once",
  "Alerts by text message or email",
  "Separate accounts for teams and sites",
];

export function Product() {
  return (
    <>
      <section className="wrap pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[1.5fr_1fr]">
          <h1 className="display max-w-[14ch] text-[clamp(2.75rem,6.4vw,5.75rem)]">
            A second pair of eyes on the line.
          </h1>
          <p className="max-w-md self-end text-lg">
            PurezaWala is software that watches kitchen video, checks each person for protective wear, and keeps a
            record of what it finds. You supply the camera.
          </p>
        </div>
        <figure className="mt-12 lg:mt-16">
          <img
            src="/footage/crew.webp"
            width={1280}
            height={720}
            alt="Four cooks outlined by the detector. Three are marked compliant, one is marked as a violation for no mask."
            className="w-full bg-tile"
          />
          <figcaption className="mt-3 max-w-2xl text-sm text-steel">
            A saved evidence frame, exactly as the detector drew it. Three workers pass; worker 5 is flagged for a
            missing mask. Test footage is AI-generated.
          </figcaption>
        </figure>
      </section>

      <section className="bg-tile">
        <div className="wrap py-20 lg:py-28">
          <h2 className="heading max-w-[20ch] text-[clamp(2rem,4.2vw,3.5rem)]">
            Follow one frame from camera to ticket.
          </h2>
          <div className="mt-12">
            <Pipeline />
          </div>
        </div>
      </section>

      <section className="wrap grid gap-x-16 gap-y-12 py-24 lg:grid-cols-[1fr_1.35fr] lg:py-32">
        <div>
          <h2 className="heading max-w-[14ch] text-[clamp(2rem,4.2vw,3.5rem)]">A record you can check.</h2>
          <p className="mt-6 max-w-md text-lg">
            Every entry carries a time, a camera, a worker number and what was wrong, with a screenshot to back it up.
            If you disagree with a flag, open the picture and look. The whole log downloads as a CSV file.
          </p>
          <Link to="/demo" className="link mt-8 inline-flex items-center gap-2 font-semibold">
            Open the monitoring demo <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ul>
          {events.slice(0, 4).map((e) => (
            <li
              key={e.evidence}
              className="grid grid-cols-[7rem_1fr] items-center gap-5 border-t border-line py-4 last:border-b sm:grid-cols-[11rem_1fr_auto]"
            >
              <img
                src={`/footage/${e.evidence}`}
                alt={`Evidence frame for worker ${e.worker}`}
                width={848}
                height={478}
                loading="lazy"
                className="w-full bg-tile"
              />
              <div>
                <p className="font-semibold">Worker {e.worker}</p>
                <p className="text-steel">{e.items.join(", ")}</p>
              </div>
              <p className="nums text-steel max-sm:hidden">{clock(e.t)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line">
        <div className="wrap py-24 lg:py-28">
          <h2 className="heading text-[clamp(2rem,4.2vw,3.5rem)]">Where the product stands</h2>
          <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-[1.3fr_1fr]">
            <div>
              <h3 className="border-b-2 border-emerald pb-3 text-xl font-semibold">Working now</h3>
              <ul>
                {now.map((x) => (
                  <li key={x} className="border-b border-line py-3.5 text-lg">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="border-b-2 border-line pb-3 text-xl font-semibold text-steel">Not built yet</h3>
              <ul>
                {later.map((x) => (
                  <li key={x} className="border-b border-line py-3.5 text-lg text-steel">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Cta title="See it on your own footage.">
        Tell us about your kitchen and what you need to keep an eye on. We’ll set up a walkthrough.
      </Cta>
    </>
  );
}
