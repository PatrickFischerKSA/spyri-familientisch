import { SectionHeading } from "./Shared.jsx";
import { FamilyTable } from "./FamilyTable.jsx";
import { illustrations } from "./content.js";
import { Stories } from "./Stories.jsx";
import { Quiz } from "./Quiz.jsx";
import { Comparison } from "./Comparison.jsx";
import { Podcast } from "./Podcast.jsx";
import { ScrollFamily } from "./ScrollFamily.jsx";

function App() {
  return (
    <main className="experience has-scroll-family relative z-10 mx-auto max-w-5xl px-5 py-8 sm:py-12">
      <ScrollFamily />
      <header className="opening mb-8 grid items-center gap-8 py-8 md:grid-cols-[1.1fr_1fr] md:py-12">
        <div>
          <p className="smallcaps text-sage">
            Johanna Spyri · Drei Erzählungen
          </p>
          <h1 className="mt-4 font-display text-5xl leading-[1.05] sm:text-6xl">
            Lernen am Familientisch
          </h1>
          <p className="mt-5 max-w-xl text-lg italic leading-relaxed text-foreground/80">
            Wer lehrt in einer Familie – und wer lernt? Drei Geschichten von
            Johanna Spyri zeigen: alle lernen voneinander.
          </p>
          <a
            href="#familientisch"
            className="explore-link mt-7 inline-flex items-center gap-5 bg-sage px-6 py-3 text-lg text-primary-foreground"
          >
            {"Komm mit an den Tisch "}
            <span aria-hidden="true">↗</span>
          </a>
          <p className="mt-4 font-mono text-xs text-muted-foreground">
            Anklicken. Zuhören. Gemeinsam entdecken.
          </p>
        </div>
        <div className="story-collage relative mx-auto w-full max-w-md pb-12 pl-9">
          <figure className="picture-paper rotate-3">
            <img
              src={illustrations.grossmutter?.url}
              alt={illustrations.grossmutter?.alt}
              width={1536}
              height={1024}
              fetchPriority="high"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="px-2 pb-1 pt-3 text-center text-lg italic text-sage">
              Kleine Geschichten, grosse Wirkung.
            </figcaption>
          </figure>
          <figure className="picture-paper absolute -bottom-1 left-0 w-[48%] -rotate-6">
            <img
              src={illustrations.titus?.url}
              alt={illustrations.titus?.alt}
              width={1536}
              height={1024}
              className="aspect-[3/2] w-full object-cover"
            />
            <figcaption className="pt-2 text-center font-mono text-[10px] text-muted-foreground">
              Spyri neu illustriert
            </figcaption>
          </figure>
        </div>
      </header>
      <nav
        aria-label="Kapitel"
        className="chapter-nav sticky top-3 z-30 mb-9 flex gap-1 overflow-x-auto border border-sage/20 bg-card/95 p-2 shadow-seat backdrop-blur-md"
      >
        <a href="#familientisch">I · Tisch</a>
        <a href="#geschichten">II · Geschichten</a>
        <a href="#podcast">III · Podcast</a>
        <a href="#familien">IV · Familien</a>
        <a href="#wissen">V · Wissen</a>
      </nav>
      <section
        id="familientisch"
        className="chapter table-chapter mb-6 border border-sage/25 bg-sage-soft px-3 py-7 sm:px-8"
      >
        <SectionHeading
          n="I"
          title="Der Familientisch"
          hint="vier Personen, vier Antworten"
        />
        <FamilyTable />
      </section>
      <div id="geschichten" className="chapter">
        <Stories />
      </div>
      <div id="podcast" className="chapter">
        <Podcast />
      </div>
      <div id="familien" className="chapter">
        <Comparison />
      </div>
      <div id="wissen" className="chapter">
        <Quiz />
      </div>
      <footer className="mt-14 border-t-2 border-foreground/25 pt-8">
        <SectionHeading n="VI" title="Schluss" className="mb-4" />
        <p className="max-w-3xl leading-relaxed">
          Die Älteren geben Lieder, Sprüche und Vorbilder weiter. Aber die
          Kinder bewegen am Ende die Erwachsenen. Lernen verläuft nicht nur von
          oben nach unten.
        </p>
        <p className="mt-8 font-mono text-xs leading-relaxed text-muted-foreground">
          Quellen: Johanna Spyri, „Ein Landaufenthalt von Onkel Titus“ (1881),
          „Und wer nur Gott zum Freunde hat“ (1882), „Was die Grossmutter
          gelehrt hat“ (1886).
        </p>
        <p className="mt-6 text-left font-mono text-[11px] tracking-wide text-muted-foreground">
          Nahla, Elina und Charlotte
        </p>
      </footer>
    </main>
  );
}

export { App };
