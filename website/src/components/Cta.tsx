import { Link } from "react-router";

export function Cta({
  title,
  children,
  next = ["/demo", "Watch a recorded session"],
}: {
  title: string;
  children: string;
  next?: [to: string, label: string];
}) {
  return (
    <section className="bg-forest text-white">
      <div className="wrap grid items-end gap-10 py-20 lg:grid-cols-[1.7fr_1fr] lg:py-28">
        <h2 className="display text-[clamp(2.25rem,5vw,4.5rem)]">{title}</h2>
        <div>
          <p className="max-w-md text-white/75">{children}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-light">
              Request a demo
            </Link>
            <Link to={next[0]} className="btn btn-line">
              {next[1]}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
