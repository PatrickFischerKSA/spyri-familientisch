# Lernen am Familientisch – Johanna Spyri

[Webspecial öffnen](https://patrickfischerksa.github.io/spyri-familientisch/)

Wer lehrt wen in der Familie? Das Webspecial verbindet einen interaktiven Familientisch mit drei Erzählungen, einem Podcast, einem Familienvergleich und einem Quiz.

Die React-Komponenten wurden aus der veröffentlichten Lovable-Vorschau rekonstruiert. Für die Bearbeitung genügen ein Texteditor, Node.js mit npm und ein Browser. Die Website läuft statisch auf GitHub Pages. Google Fonts liefert die Schriften.

## Wo ändere ich was?

| Bereich | Dateien |
| --- | --- |
| Einstieg, Kapitel, Navigation und Schluss | [App.jsx](src/App.jsx) |
| Personen und Aussagen | [people.js](src/people.js) |
| Familientisch und Sitzordnung | [FamilyTable.jsx](src/FamilyTable.jsx) |
| Zeichnungen und bewegte Familie | [Portrait.jsx](src/Portrait.jsx), [Food.jsx](src/Food.jsx), [ScrollFamily.jsx](src/ScrollFamily.jsx) |
| Erzählungen, Vergleichstexte, Quizfragen und Bildzuordnung | [content.js](src/content.js) |
| Aufklappbare Geschichten und Vergleichsfragen | [Stories.jsx](src/Stories.jsx), [Comparison.jsx](src/Comparison.jsx) |
| Podcast, Begleittexte und Audiolink | [Podcast.jsx](src/Podcast.jsx) |
| Quizablauf und Auswertung | [Quiz.jsx](src/Quiz.jsx) |
| Überschriften und Symbole | [Shared.jsx](src/Shared.jsx) |
| Farben, Typografie und Bewegung | [theme.css](src/theme.css), [base.css](src/base.css), [animation.css](src/animation.css) |
| Vorhandene Tailwind-Klassen und CSS-Eigenschaften | [utilities.css](src/utilities.css), [properties.css](src/properties.css) |
| Seitentitel, Vorschautexte und Schriften | [page.html](src/page.html) |
| Bilder und Tonaufnahme | [assets](assets/) |

Für eine weitere Quizfrage in `questions` einen Eintrag mit `quote` und `answer` ergänzen. Die Antwort ist die ID der richtigen Geschichte. Dieselben IDs verbinden die Geschichten mit den Vergleichstexten und Bildern.

Die CSS-Klassen der Vorschau liegen als lesbares CSS vor. Neue Klassen direkt im CSS definieren. Der Build enthält keinen Tailwind-Compiler.

## Lokal bearbeiten und veröffentlichen

Mit Node.js 24 getestet. Im Projektordner ausführen.

```sh
npm ci
npm test
npm start
```

Die Vorschau läuft auf [localhost:8000](http://localhost:8000/) und benötigt Python 3. Nach Änderungen in einem zweiten Terminal `npm test` ausführen und die Seite neu laden.

[build.mjs](build.mjs) erzeugt aus denselben Komponenten das vorgerenderte HTML und das Browserprogramm. `npm test` erstellt die Seite und prüft Inhaltsverweise, Sitzplätze, Sprungziele und Dateien. Vor der Veröffentlichung zusätzlich Tisch, Kapitel, Podcast und Quiz im Browser ausprobieren.

Die erzeugten Dateien `index.html`, `assets/app.js` und `assets/styles.css` werden beim Build überschrieben. Änderungen in `src/` vornehmen und die erzeugten Dateien zusammen mit dem Quellcode auf `main` einchecken. GitHub Pages veröffentlicht den Stammordner automatisch.
