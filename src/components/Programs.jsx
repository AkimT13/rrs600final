import { programs } from "../data/programs";

const imageMap = {
  "Free Breakfast for Children Program": "program-breakfast.jpeg",
  "Community Health Clinics": "program-clinic.jpeg",
  "Liberation Schools": "program-school.jpg",
  "Additional support programs": "program-community.jpg",
};

export default function Programs() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {programs.map((p) => (
        <div
          key={p.name}
          className="overflow-hidden rounded-2xl border border-museumLine bg-white/80 shadow-museum"
        >
          <img
            src={`/images/${imageMap[p.name]}`}
            alt={p.name}
            className="h-48 w-full object-cover"
          />
          <div className="p-5">
            <h3 className="font-display text-xl">{p.name}</h3>
            <p className="mt-2 text-ink/70">{p.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}