import { Cta } from "../components/Cta";
import { Photo } from "../components/Photo";
import { industries } from "../data/industries";

/** Each row gets its own proportions so six sections don’t read as one repeated card. */
const layouts = [
  { grid: "lg:grid-cols-[1.9fr_1fr]", photo: "lg:h-auto lg:min-h-[34rem]", flip: false },
  { grid: "lg:grid-cols-[1fr_1.4fr]", photo: "lg:h-auto lg:min-h-[28rem]", flip: true },
  { grid: "lg:grid-cols-[1.2fr_1fr]", photo: "lg:h-auto lg:min-h-[30rem]", flip: false },
  { grid: "lg:grid-cols-[1fr_2.1fr]", photo: "lg:h-auto lg:min-h-[26rem]", flip: true },
  { grid: "lg:grid-cols-[1.6fr_1fr]", photo: "lg:h-auto lg:min-h-[36rem]", flip: false },
  { grid: "lg:grid-cols-[1fr_1.3fr]", photo: "lg:h-auto lg:min-h-[30rem]", flip: true },
];

export function Industries() {
  return (
    <>
      <section className="wrap pt-12 pb-14 lg:pt-20 lg:pb-20">
        <h1 className="display max-w-[16ch] text-[clamp(2.75rem,6.4vw,5.75rem)]">
          Same five checks. Very different kitchens.
        </h1>
        <div className="mt-10 grid gap-x-12 gap-y-8 lg:grid-cols-[1fr_1.4fr]">
          <p className="max-w-md text-lg">
            These are the places PurezaWala is being built for, and what we think it can do in each one.
          </p>
          <ul className="flex flex-wrap content-start gap-x-6 gap-y-2 text-lg">
            {industries.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="link font-semibold">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {industries.map((item, i) => {
        const l = layouts[i];
        return (
          <section key={item.id} id={item.id} className="scroll-mt-20 border-t border-line">
            <div className={`grid ${l.grid}`}>
              <div className={`relative h-72 sm:h-96 ${l.photo} ${l.flip ? "lg:order-2" : ""}`}>
                <Photo
                  name={item.photo}
                  alt={item.alt}
                  eager={i === 0}
                  sizes="(min-width: 64rem) 65vw, 100vw"
                  className="absolute inset-0 h-full w-full"
                />
              </div>
              <div
                className={`flex flex-col justify-between gap-10 px-[clamp(1.25rem,4vw,3rem)] py-10 lg:py-12 ${l.flip ? "lg:pl-[max(clamp(1.25rem,4vw,3rem),calc((100vw-84rem)/2+3rem))]" : "lg:pr-[max(clamp(1.25rem,4vw,3rem),calc((100vw-84rem)/2+3rem))]"}`}
              >
                <div>
                  <h2 className="text-xl font-semibold text-emerald">{item.name}</h2>
                  <p className="heading mt-3 text-[clamp(1.75rem,2.6vw,2.5rem)]">{item.lead}</p>
                  <p className="mt-5 max-w-xl">{item.body}</p>
                </div>
                <dl className="grid max-w-xl gap-x-6 text-[0.975rem] sm:grid-cols-2">
                  <div className="border-t border-line py-3">
                    <dt className="text-steel">Camera over</dt>
                    <dd className="mt-0.5 font-semibold">{item.camera}</dd>
                  </div>
                  <div className="border-t border-line py-3">
                    <dt className="text-steel">Watch first</dt>
                    <dd className="mt-0.5 font-semibold">{item.watch}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>
        );
      })}

      <Cta title="Run a different kind of kitchen?">
        If people prepare food there and someone has to answer for hygiene, we’d like to hear how you do it today.
      </Cta>
    </>
  );
}
