import { Cta } from "../components/Cta";
import { Photo } from "../components/Photo";

const WHO =
  "https://www.who.int/news/item/04-06-2026-unsafe-food-causes-866-million-illnesses-and-1.5-million-deaths-annually--young-children-at-highest-risk";

const credits: [string, string, string][] = [
  ["Cheng Shi Song", "ndloYdUILfE", "Fast food kitchen"],
  ["Nico Smit", "25DGbmQ_KPI", "Chef at the range"],
  ["Stella He", "hM6MSq__M0Q", "Working counter"],
  ["Holzke Menü", "pH1esP-CHpM", "Prepared trays"],
  ["Walter Otto", "PT70CT6mATQ", "Packing chocolates"],
  ["Ricardo Gomez Angel", "rO6709B116E", "Steel kitchen"],
  ["JC Gellidon", "80GJUuOhXgA", "Restaurant line"],
  ["Eugeniya Belova", "oQxFV87QLpg", "Cook at night"],
  ["Adhitya Sibikumar", "YFK5dBI6Ftc", "Kitchen window"],
];

export function About() {
  return (
    <>
      <section className="lg:grid lg:min-h-[calc(100vh-4.25rem)] lg:max-h-[58rem] lg:grid-cols-[1.45fr_1fr]">
        <div className="flex flex-col justify-between gap-12 px-[clamp(1.25rem,4vw,3rem)] py-12 lg:py-16 lg:pl-[max(clamp(1.25rem,4vw,3rem),calc((100vw-84rem)/2+3rem))]">
          <h1 className="display max-w-[13ch] text-[clamp(2.75rem,6vw,5.5rem)]">
            Clean kitchens shouldn’t depend on who’s watching.
          </h1>
          <div className="max-w-xl space-y-4 text-lg">
            <p>
              Most kitchens have good rules. What they don’t have is someone free to check them at eight on a Friday
              night. We’re building PurezaWala to do that part.
            </p>
            <p className="text-steel">
              <em className="text-ink">Pureza</em> is Spanish and Portuguese for purity. A{" "}
              <em className="text-ink">wala</em>, in Urdu and Punjabi, is the person you go to for something.
            </p>
          </div>
        </div>
        <Photo
          name="night"
          alt="A cook working alone under hanging lamps at night"
          eager
          sizes="(min-width: 64rem) 42vw, 100vw"
          className="h-[26rem] w-full object-[50%_70%] lg:h-full"
        />
      </section>

      <section className="bg-tile">
        <div className="wrap py-24 lg:py-32">
          <h2 className="heading max-w-[20ch] text-[clamp(2rem,4.2vw,3.5rem)]">
            The problem is bigger than one bad kitchen.
          </h2>
          <div className="mt-14 grid gap-x-16 gap-y-10 lg:grid-cols-[1.2fr_1fr]">
            <div className="grid gap-10 sm:grid-cols-2">
              <p>
                <span className="display nums block text-[clamp(3.5rem,7vw,6rem)] text-emerald">866m</span>
                <span className="mt-3 block max-w-[16rem] text-lg">illnesses a year caused by unsafe food</span>
              </p>
              <p>
                <span className="display nums block text-[clamp(3.5rem,7vw,6rem)] text-emerald">1.5m</span>
                <span className="mt-3 block max-w-[16rem] text-lg">
                  deaths a year, with young children at highest risk
                </span>
              </p>
              <p className="text-sm text-steel sm:col-span-2">
                Worldwide estimates,{" "}
                <a className="link" href={WHO} target="_blank" rel="noreferrer">
                  World Health Organization, June 2026
                </a>
                . They cover every cause, including contaminated water and chemicals, not only kitchen hygiene.
              </p>
            </div>
            <div className="max-w-lg space-y-5 text-lg">
              <p>
                No camera fixes all of that. But gloves, masks, hairnets and aprons exist because hands, breath and hair
                carry germs to food, and they only work while people are wearing them.
              </p>
              <p>
                Supervisors get pulled away. Inspectors visit and leave. Paper checklists get filled in at the end of
                the shift, from memory. The gap isn’t knowledge. It’s attention.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-x-16 gap-y-12 py-24 lg:grid-cols-[1fr_1.4fr] lg:py-32">
        <h2 className="heading max-w-[12ch] text-[clamp(2rem,4.2vw,3.5rem)]">Why let software do the watching</h2>
        <div className="max-w-2xl space-y-9 text-lg">
          <div>
            <h3 className="text-xl font-semibold">It doesn’t get busy</h3>
            <p className="mt-1.5">Computer vision checks the hundredth frame the same way it checked the first.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">It leaves something to learn from</h3>
            <p className="mt-1.5">
              A log shows patterns a single check can’t: the same station, the same hour, the same missing item.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">It frees up the supervisor</h3>
            <p className="mt-1.5">The software spots and records. People decide what it means, and do the coaching.</p>
          </div>
        </div>
      </section>

      <section className="bg-coal text-white">
        <div className="wrap grid gap-x-16 gap-y-12 py-24 lg:grid-cols-2 lg:py-32">
          <div>
            <h2 className="heading text-[clamp(1.9rem,3.4vw,3rem)]">Where we are</h2>
            <p className="mt-6 max-w-lg text-lg text-white/75">
              PurezaWala is an early-stage project under active development. The detection pipeline, tracking,
              confirmation rule and dashboard all run today, on test footage. The next step is a working commercial
              kitchen, with people who can tell us what we’ve missed.
            </p>
          </div>
          <div>
            <h2 className="heading text-[clamp(1.9rem,3.4vw,3rem)]">Where we’re going</h2>
            <p className="mt-6 max-w-lg text-lg text-white/75">
              We want good hygiene to be something any kitchen can show, not just claim, whether it’s a hotel with five
              restaurants or a single counter on a side street. Affordable, easy to question, and running on the cameras
              a kitchen already has.
            </p>
          </div>
        </div>
      </section>

      <section id="credits" className="wrap scroll-mt-20 py-16">
        <h2 className="text-lg font-semibold">Photo credits</h2>
        <p className="mt-2 max-w-3xl text-steel">
          Photographs come from Unsplash. They show kitchens in general, not PurezaWala customers. Frames with detection
          boxes come from our own tests on AI-generated footage.
        </p>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] text-steel">
          {credits.map(([name, id, what]) => (
            <li key={id}>
              {what}:{" "}
              <a className="link" href={`https://unsplash.com/photos/${id}`} target="_blank" rel="noreferrer">
                {name}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <Cta title="Help us get this into a real kitchen.">
        If you run one, supply one or fund people who do, we’d like to talk.
      </Cta>
    </>
  );
}
