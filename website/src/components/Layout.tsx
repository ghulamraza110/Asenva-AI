import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav, notFoundMeta, pages, site } from "../site";
import { FullLogo, Logo } from "./Logo";

const tones: Record<string, string> = {
  "/": "bg-forest text-white border-white/12",
  "/technology": "bg-forest text-white border-white/12",
  "/demo": "bg-coal text-white border-white/12",
};

function useDocumentMeta(pathname: string) {
  useEffect(() => {
    const meta = pages.find((p) => p.path === pathname) ?? notFoundMeta;
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
  }, [pathname]);
}

export function Layout() {
  const location = useLocation();
  const pathname = location.pathname.replace(/(.)\/$/, "$1");
  const [open, setOpen] = useState(false);
  useDocumentMeta(pathname);

  useEffect(() => {
    setOpen(false);
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, location.hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const tone = tones[pathname] ?? "bg-paper text-ink border-line";

  return (
    <>
      <a href="#main" className="btn btn-dark fixed top-3 left-3 z-[60] -translate-y-24 focus:translate-y-0">
        Skip to content
      </a>
      <header className={`sticky top-0 z-50 border-b ${tone}`}>
        <div className="wrap flex h-[4.25rem] items-center justify-between gap-6">
          <Link to="/" aria-label="Asenva AI home" className="flex">
            <Logo />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-7 text-[0.975rem] font-medium lg:flex">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `border-b-2 py-1 transition-opacity ${isActive ? "border-emerald-lit" : "border-transparent opacity-75 hover:opacity-100"}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className={`btn !min-h-10 !px-4 !py-2 text-[0.95rem] max-xs:hidden ${tones[pathname] ? "btn-light" : "btn-dark"}`}
            >
              Request a demo
            </Link>
            <button
              type="button"
              className="-mr-2 grid h-11 w-11 place-items-center lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <nav
            id="mobile-nav"
            aria-label="Main"
            className={`absolute inset-x-0 top-full h-[calc(100dvh-4.25rem)] overflow-y-auto lg:hidden ${tone}`}
          >
            <ul className="wrap pt-4 pb-10">
              {[...nav, { to: "/demo", label: "Monitoring demo" }].map((item) => (
                <li key={item.to} className="border-b border-current/15">
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    className="heading block py-4 text-3xl aria-[current=page]:underline aria-[current=page]:decoration-emerald-lit aria-[current=page]:underline-offset-8"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>

      <footer className="bg-coal text-white">
        <div className="wrap grid gap-12 py-16 md:grid-cols-[1.6fr_1fr_1fr] lg:py-20">
          <div>
            <FullLogo className="h-32 w-auto" />
            <p className="mt-6 max-w-sm text-lg font-semibold">
              {site.tagline.split(/(?<=\.) /).map((part) => (
                <span key={part} className="block">
                  {part}
                </span>
              ))}
            </p>
            <p className="mt-3 max-w-sm text-white/70">
              Hygiene and PPE monitoring for commercial kitchens, using the cameras and computer vision to catch what a
              busy shift misses.
            </p>
            <p className="mt-5 max-w-sm text-white/70">An early-stage project, in active development.</p>
          </div>
          <ul className="grid grid-cols-2 content-start gap-x-6 gap-y-3 md:grid-cols-1">
            {[...nav.slice(1), { to: "/demo", label: "Monitoring demo" }].map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-white/80 hover:text-white hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="space-y-3 text-white/80">
            {site.contactEmail ? (
              <a className="link block break-words" href={`mailto:${site.contactEmail}`}>
                {site.contactEmail}
              </a>
            ) : (
              <p className="text-white/60">Email address to be added</p>
            )}
            <a
              className="inline-flex items-center gap-1.5 hover:text-white hover:underline"
              href={site.repo}
              target="_blank"
              rel="noreferrer"
            >
              Source on GitHub <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="border-t border-white/12">
          <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 py-6 text-sm text-white/60">
            <p>© 2026 Asenva AI</p>
            <p>
              Kitchen photographs from Unsplash.{" "}
              <Link to="/about#credits" className="link">
                Photo credits
              </Link>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
