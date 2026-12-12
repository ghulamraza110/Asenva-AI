import { clock, type Event } from "../lib/session";

export function Ticket({ event, className = "" }: { event: Event; className?: string }) {
  return (
    <div className={`ticket ${className}`}>
      <p className="flex justify-between">
        <span>CAM 1</span>
        <span>{clock(event.t)}</span>
      </p>
      <hr />
      <p className="text-[1.0625rem] font-semibold">WORKER {event.worker}</p>
      <ul className="mt-1 uppercase">
        {event.items.map((item) => (
          <li key={item}>{item === "Phone" ? "Phone in use" : item}</li>
        ))}
      </ul>
      <hr />
      <p className="text-[0.6875rem]">FRAME {event.frame}</p>
    </div>
  );
}
