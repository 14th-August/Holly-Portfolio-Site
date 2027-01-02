import { pastEvents } from "@/utils/site";

/* Band of Holly's past events gliding slowly and continuously to the
   left. The list is drawn twice and slides by exactly one copy, so the loop
   has no visible jump; spacing belongs to each item to keep the copies equal.
   With reduced motion on, it shows one still copy that scrolls sideways. */
export default function PastEvents() {
  return (
    <section className="w-full font-logo text-foreground">
      <h2 className="mb-10 pl-[0.15em] text-center text-2xl font-semibold uppercase tracking-[0.15em]">
        Past Events
      </h2>
      <div className="overflow-hidden bg-floral motion-reduce:overflow-x-auto">
        <div className="flex w-max animate-marquee motion-reduce:animate-none">
          {[false, true].map((isCopy) => (
            <ul
              key={String(isCopy)}
              aria-hidden={isCopy || undefined}
              className={`flex shrink-0 ${isCopy ? "motion-reduce:hidden" : ""}`}
            >
              {pastEvents.map((event) => (
                <li
                  key={event.name}
                  className="flex flex-col items-center whitespace-nowrap px-8 py-7 md:px-10 md:py-8"
                >
                  <span className="-mr-[0.15em] text-base font-semibold uppercase leading-tight tracking-[0.15em] md:text-xl">
                    {event.name}
                  </span>
                  <span className="mt-1.5 text-xs font-medium leading-tight tracking-[0.1em] md:text-sm">
                    {event.years}
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
