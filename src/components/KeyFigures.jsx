import { keyFigures } from "../data/figures";

const imageMap = {
  "Huey P. Newton": "figure-newton.jpg",
  "Bobby Seale": "figure-seale.jpg",
  "Fred Hampton": "figure-hampton.jpg",
  "Elaine Brown": "figure-brown.jpg",
  "Kathleen Cleaver": "figure-cleaver.jpg",
};

export default function KeyFigures() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {keyFigures.map((f) => (
        <div
          key={f.name}
          className="overflow-hidden rounded-2xl border border-museumLine bg-white/80 shadow-museum"
        >
          <img
            src={`/images/${imageMap[f.name]}`}
            alt={f.name}
            className="h-56 w-full object-cover"
          />
          <div className="p-5">
            <h3 className="font-display text-xl">{f.name}</h3>
            <p className="text-sm text-ink/60">{f.role}</p>
            <p className="mt-2 text-ink/70">{f.bio}</p>
          </div>
        </div>
      ))}
    </div>
  );
}