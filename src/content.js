const stories = [
  {
    id: "titus",
    title: "Ein Landaufenthalt von Onkel Titus",
    year: 1881,
    family: "Dora, Onkel Titus, Tante Ninette und die Familie Birkenfeld",
    summary:
      "Dora kommt nach dem Tod ihres Vaters zum stillen Onkel Titus. Die laute Nachbarsfamilie Birkenfeld verändert alle – am meisten den Onkel.",
    quote: "»Gott sitzt im Regimente / Und führet alles wohl.«",
  },
  {
    id: "freunde",
    title: "Und wer nur Gott zum Freunde hat",
    year: 1882,
    family: "Die Witwe Afra mit Basti und Fränzeli in Bürglen",
    summary:
      "Die arme Witwe Afra lehrt ihre Kinder Basti und Fränzeli ein Lied. Genau dieses Lied rettet die Familie vor der Trennung.",
    quote: "»Und wer nur Gott zum Freunde hat, / Dem hilft er immer wieder.«",
  },
  {
    id: "grossmutter",
    title: "Was die Grossmutter gelehrt hat",
    year: 1886,
    family: "Die alte Waschkäthe und ihr Enkelkind Trini in Hochtannen",
    summary:
      "Die Grossmutter soll ihr Enkelkind Trini in eine Fabrik schicken. Weil Trini lebt, was sie ihm beigebracht hat, darf es bleiben.",
    quote: "»Drum, meine Seele, sei du still / Zu Gott, wie sich’s gebühret …«",
  },
];
const topics = [
  {
    id: "autoritaet",
    question: "Wer besitzt in der Familie Autorität?",
    lead: "Nicht der Lauteste – sondern wer Verantwortung übernimmt.",
    paragraphs: [
      {
        book: "grossmutter",
        text: "Die Grossmutter entscheidet – und will zuerst „mit dem Kinde reden“.",
      },
      {
        book: "freunde",
        text: "Mutter Afra trägt nach Josephs Tod alles allein. Ihre Autorität ist leise.",
      },
      {
        book: "titus",
        text: "Bei Birkenfelds gibt der Papa den Takt vor: pünktlich zu den Mahlzeiten.",
      },
    ],
    takeaway: "Autorität entsteht durch Fürsorge, nicht durch Rang.",
  },
  {
    id: "erziehung",
    question: "Wird durch Regeln, Vorbilder oder Geschichten erzogen?",
    lead: "Regeln gibt es – aber Lieder, Sprüche und Vorbilder prägen stärker.",
    paragraphs: [
      {
        book: "freunde",
        text: "Afra lehrt ihre Kinder ein Lied. Es wird zu ihrer Lebensregel.",
      },
      {
        book: "titus",
        text: "Dora hält sich am Spruch ihres Vaters fest: „Gott sitzt im Regimente.“",
      },
      {
        book: "grossmutter",
        text: "Trini teilt seine Äpfel – weil die Grossmutter es so vorlebt.",
      },
    ],
    takeaway: "Erzogen wird vor allem durch Vorbilder und Geschichten.",
  },
  {
    id: "wissen",
    question: "Welches Wissen geben ältere Menschen weiter?",
    lead: "Weniger Schulwissen – mehr Haltung: Fleiss, Vertrauen, Durchhalten.",
    paragraphs: [
      {
        book: "grossmutter",
        text: "Fleiss und Geschick – und Trost, wenn etwas weh tut.",
      },
      {
        book: "titus",
        text: "Doras Vater gibt ihr Menschen mit, bei denen sie sicher ist.",
      },
      {
        book: "freunde",
        text: "Ein Lied – das einzige, was die arme Familie verschenken kann.",
      },
    ],
    takeaway: "Ältere geben Erfahrung, Glauben und Werte weiter.",
  },
  {
    id: "konflikte",
    question: "Können Kinder familiäre Konflikte verändern?",
    lead: "Ja – in jeder der drei Geschichten.",
    paragraphs: [
      {
        book: "titus",
        text: "Rolf und der kleine Hunne machen aus dem mürrischen Onkel einen Freund.",
      },
      {
        book: "freunde",
        text: "Der Gesang von Basti und Fränzeli bringt die rettende Hilfe.",
      },
      {
        book: "grossmutter",
        text: "Weil Trini fleissig ist, muss es nicht in die Fabrik.",
      },
    ],
    takeaway: "Kinder bringen festgefahrene Situationen in Bewegung.",
  },
];
const questions = [
  {
    quote: "Wer bringt dem Onkel immer neue Rätsel?",
    answer: "titus",
  },
  {
    quote: "Wer singt an Neujahr von Haus zu Haus?",
    answer: "freunde",
  },
  {
    quote: "Wer soll in die Fabrik im Reusstal?",
    answer: "grossmutter",
  },
  {
    quote: "Wo hängt am Ende ein Liedvers an der Wand?",
    answer: "freunde",
  },
  {
    quote: "Wer bekommt goldene Äpfel geschenkt?",
    answer: "grossmutter",
  },
];
const illustrations = {
  titus: {
    url: "./assets/spyri-titus.webp",
    alt: "Illustration: Onkel Titus mit Dora und den Kindern im Garten",
  },
  freunde: {
    url: "./assets/spyri-song.webp",
    alt: "Illustration: Afra mit Basti und Fränzeli beim Singen im Winter",
  },
  grossmutter: {
    url: "./assets/spyri-apples.webp",
    alt: "Illustration: Die Grossmutter und Trini im Apfelgarten",
  },
};
export { stories, topics, questions, illustrations };
