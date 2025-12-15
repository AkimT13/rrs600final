import Navbar from "./components/Navbar";
import Section from "./components/Section";
import Timeline from "./components/Timeline";
import Programs from "./components/Programs";
import KeyFigures from "./components/KeyFigures";

export default function App() {
  return (
    <div className="min-h-screen bg-parchment text-ink">
      <Navbar />

      <main className="mx-auto max-w-[1100px] px-5">
        <Section
          id="home"
          title="Home"
          lead="An exhibit style overview of the Black Panther Party for Self Defense."
        >
          <div className="overflow-hidden rounded-2xl border border-museumLine bg-white/80 shadow-museum">
            <img
              src="/images/hero.jpg"
              alt="Black Panther Party"
              className="h-72 w-full object-cover"
            />
            <div className="p-5">
              <p className="text-ink/70">
                In 1966, the Black Panther Party for Self Defense was founded in Oakland, California by Huey P. Newton and Bobby Seale. The Party emerged during a time of racial inequality and police violence toward African American communities. The Panthers believed in self determination and community empowerment.
              </p>
            </div>
          </div>
        </Section>

        <Section id="timeline" title="Timeline">
          <Timeline />
        </Section>

        <Section id="programs" title="Community Programs">
          <Programs />
        </Section>

        <Section id="figures" title="Key Figures">
          <KeyFigures />
        </Section>

        <footer className="py-10 text-sm text-ink/60">
          Museum style Black Panther Party project
        </footer>
      </main>
    </div>
  );
}