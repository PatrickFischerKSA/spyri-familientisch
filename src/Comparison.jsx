import { SectionHeading } from "./Shared.jsx";
import { stories, topics, illustrations } from "./content.js";
const headings = {
  autoritaet: "Wer bestimmt?",
  erziehung: "Wie wird erzogen?",
  wissen: "Was geben die Älteren weiter?",
  konflikte: "Was verändern die Kinder?",
};
const colors = [
  "bg-sage-soft border-sage/30",
  "bg-learn-soft border-learn/30",
  "bg-honey-soft border-honey/30",
];

function Comparison() {
  return (
    <section className="py-14" aria-labelledby="families-heading">
      <SectionHeading
        n="IV"
        title="Familien vergleichen"
        hint="drei Familien – was ist gleich, was ist anders?"
      />
      <p
        id="families-heading"
        className="mb-7 max-w-prose text-lg italic text-muted-foreground"
      >
        Schau dir die Familien an. Öffne dieselbe Frage bei allen drei und
        vergleiche ihre Antworten.
      </p>
      <div className="grid items-start gap-5 md:grid-cols-3">
        {stories.map((story, index) => {
          const illustration = illustrations[story.id];
          return (
            <article
              key={story.id}
              className={`family-story min-w-0 overflow-hidden border ${colors[index] ?? colors[0]}`}
            >
              {illustration && (
                <img
                  src={illustration.url}
                  alt={illustration.alt}
                  width={1536}
                  height={1024}
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover"
                />
              )}
              <div className="px-5 pb-5 pt-4">
                <p className="smallcaps text-muted-foreground">{story.year}</p>
                <h3 className="mt-2 font-display text-xl italic leading-snug md:min-h-20">
                  {story.title}
                </h3>
                <p className="mb-5 mt-2 text-base leading-snug md:min-h-16">
                  {story.family}
                </p>
                {topics.map((topic) => (
                  <details
                    key={topic.id}
                    className="border-t border-foreground/20 py-3"
                  >
                    <summary className="cursor-pointer text-base leading-snug marker:text-primary">
                      {headings[topic.id]}
                    </summary>
                    <p className="mt-3 leading-relaxed">
                      {
                        topic.paragraphs.find(
                          (paragraph) => paragraph.book === story.id,
                        )?.text
                      }
                    </p>
                  </details>
                ))}
              </div>
            </article>
          );
        })}
      </div>
      <p className="mt-3 font-mono text-xs leading-relaxed text-muted-foreground">
        Neu erstellte Illustrationen zu den Erzählungen – keine Originalbilder
        aus den Büchern.
      </p>
      <div className="mt-7 border-l-2 border-sage bg-sage-soft/60 px-5 py-4">
        <p className="smallcaps text-sage">Was die drei verbindet</p>
        <p className="mt-2 text-lg leading-relaxed">
          Die Erwachsenen geben Halt. Die Kinder bringen Veränderung. Familie
          bedeutet in allen drei Geschichten: füreinander da sein.
        </p>
      </div>
    </section>
  );
}

export { Comparison };
