export default function Section({ id, title, lead, children }) {
  return (
    <section id={id} className="scroll-mt-24 py-10">
      <h2 className="font-display text-3xl text-ink">{title}</h2>
      {lead && (
        <p className="mt-2 max-w-[80ch] font-body text-ink/70">
          {lead}
        </p>
      )}
      <div className="mt-6">{children}</div>
    </section>
  );
}