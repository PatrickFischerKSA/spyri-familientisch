import { SectionHeading } from "./Shared.jsx";
import { useState } from "react";
const podcastUrl = "./assets/podcast-spyri.m4a";

function Podcast() {
  const [failed, setFailed] = useState(false);
  return (
    <section className="py-14" aria-labelledby="podcast-title">
      <SectionHeading n="III" title="Unser Podcast" />
      <div className="border-y border-learn/25 bg-learn-soft px-5 py-6 sm:px-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 id="podcast-title" className="font-display text-2xl italic">
            Was lernen wir in einer Familie?
          </h3>
          <span className="font-mono text-xs text-muted-foreground">
            5:06 Minuten
          </span>
        </div>
        <p className="mt-3 max-w-prose leading-relaxed">
          Unsere Gedanken zu den drei Erzählungen: über Vertrauen, Vorbilder und
          das Lernen zwischen den Generationen.
        </p>
        <audio
          controls={true}
          preload="metadata"
          aria-label="Podcast: Was lernen wir in einer Familie?"
          className="mt-5 block h-14 w-full"
          onError={() => setFailed(true)}
        >
          <source src={podcastUrl} type="audio/mp4" />
          Dein Browser unterstützt die Tonwiedergabe nicht.
        </audio>
        {failed && (
          <p role="alert" className="mt-3 text-destructive">
            Die Aufnahme konnte nicht geladen werden. Du kannst sie direkt
            öffnen.
          </p>
        )}
        <a
          href={podcastUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 text-primary underline-offset-4 hover:underline mt-2 h-auto p-0 font-mono text-xs"
        >
          Originalaufnahme öffnen
        </a>
      </div>
      <details className="group border-b border-foreground/20 py-4">
        <summary className="cursor-pointer font-display text-xl marker:text-primary">
          Der Podcast und unsere vier Fragen
        </summary>
        <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          <div>
            <dt className="smallcaps text-primary">Autorität</dt>
            <dd className="mt-2 leading-relaxed">
              Erwachsene geben Orientierung. Respekt entsteht aber vor allem
              durch Vertrauen und Fürsorge – nicht allein durch Macht.
            </dd>
          </div>
          <div>
            <dt className="smallcaps text-primary">Erziehung</dt>
            <dd className="mt-2 leading-relaxed">
              Kinder beobachten, wie Erwachsene handeln. Wie die Lieder und
              Vorbilder in den Geschichten prägt das mehr als blosse Verbote.
            </dd>
          </div>
          <div>
            <dt className="smallcaps text-primary">Wissen der Älteren</dt>
            <dd className="mt-2 leading-relaxed">
              Besonders Trinis Grossmutter gibt Lebenserfahrung weiter. Im
              Podcast stehen dabei Mitgefühl, Verantwortung und
              Durchhaltevermögen im Mittelpunkt.
            </dd>
          </div>
          <div>
            <dt className="smallcaps text-primary">Die Rolle der Kinder</dt>
            <dd className="mt-2 leading-relaxed">
              Auch Erwachsene lernen von Kindern. Das erklärt, weshalb Kinder in
              den drei Geschichten festgefahrene Situationen verändern können.
            </dd>
          </div>
        </dl>
      </details>
      <details className="border-b border-foreground/20 py-4">
        <summary className="cursor-pointer font-display text-xl marker:text-primary">
          Gehört nur zur Familie, wer verwandt ist?
        </summary>
        <p className="mt-4 max-w-prose leading-relaxed">
          Im Podcast geht unser Familienbegriff noch weiter: Entscheidend sind
          Zusammenhalt, Vertrauen und Unterstützung. Auch Freundinnen, Freunde,
          Pflege- oder Stiefeltern können Familie sein. Dazu passt Dora, die bei
          der Familie Birkenfeld Geborgenheit findet.
        </p>
        <p className="mt-4 max-w-prose font-display text-xl italic leading-relaxed">
          Lernen zwischen den Generationen geht in beide Richtungen – damals bei
          Spyri und heute an unserem Familientisch.
        </p>
      </details>
    </section>
  );
}

export { Podcast };
