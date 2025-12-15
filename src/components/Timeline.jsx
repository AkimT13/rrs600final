import { useState } from "react";
import { timelineEvents } from "../data/timeline";

export default function Timeline() {
  const [active, setActive] = useState(0);
  const event = timelineEvents[active];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-museumLine bg-white/80 p-5 shadow-museum">
        <div className="flex flex-wrap gap-2">
          {timelineEvents.map((e, i) => (
            <button
              key={e.year}
              onClick={() => setActive(i)}
              className={`rounded-full border px-3 py-2 text-left text-sm ${
                i === active
                  ? "border-brass bg-parchment"
                  : "border-museumLine bg-white hover:border-brass/60"
              }`}
            >
              <div className="font-display">{e.year}</div>
              <div className="text-xs text-ink/70">{e.title}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-museumLine bg-white/80 shadow-museum">
        <img
          src={`/images/${imageForYear(event.year)}`}
          alt={event.title}
          className="h-64 w-full object-cover"
        />
        <div className="p-5">
          <h3 className="font-display text-xl">{event.year}</h3>
          <p className="mt-2 text-ink/70">{event.body}</p>
        </div>
      </div>
    </div>
  );
}

function imageForYear(year) {
  if (year === "1966") return "timeline-1966.webp";
  if (year === "1967") return "timeline-1967.jpeg";
  if (year === "1969") return "timeline-1969.jpeg";
  if (year === "Early 1970s") return "timeline-1970s.jpg";
  return "timeline-1980s.jpg";
}