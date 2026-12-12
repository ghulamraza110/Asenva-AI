import { Link } from "react-router";

export function NotFound() {
  return (
    <section className="wrap grid min-h-[70vh] content-center gap-x-16 gap-y-10 py-20 md:grid-cols-[auto_1fr] md:items-center">
      <div className="w-60 drop-shadow-[0_10px_18px_rgb(16_41_31/0.22)]">
        <div className="ticket">
          <p className="flex justify-between">
            <span>CAM 1</span>
            <span>0:00.0</span>
          </p>
          <hr />
          <p className="text-[1.0625rem] font-semibold">PAGE 404</p>
          <p className="mt-1">
            NO PAGE
            <br />
            NO MENU
            <br />
            NO KITCHEN
          </p>
          <hr />
          <p className="text-[0.6875rem]">NOTHING IN FRAME</p>
        </div>
      </div>
      <div>
        <h1 className="display text-[clamp(2.5rem,5.5vw,4.75rem)]">There’s nothing here.</h1>
        <p className="mt-5 max-w-md text-lg">The page may have moved, or the address has a typo.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link to="/" className="btn btn-dark">
            Go to the home page
          </Link>
          <Link to="/demo" className="btn btn-line">
            Watch the demo
          </Link>
        </div>
      </div>
    </section>
  );
}
