export default function Navbar() {
  const links = [
    { id: "home", label: "Home" },
    { id: "timeline", label: "Timeline" },
    { id: "programs", label: "Community Programs" },
    { id: "figures", label: "Key Figures" },
  ];

  const goTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-museumLine bg-parchment2/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1100px] items-center justify-between px-5 py-3">
        <div className="font-display text-lg text-ink">
          Black Panther Party
        </div>

        <nav className="flex gap-2">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => goTo(l.id)}
              className="rounded-full border border-museumLine bg-white/80 px-3 py-1.5 text-sm text-ink/80 hover:border-brass"
            >
              {l.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}