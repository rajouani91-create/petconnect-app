// Ratgeber-Artikel (öffentliche, indexierbare Seiten unter /ratgeber/). Bisher nur auf Deutsch.
// Neuer Artikel: Eintrag in GUIDES ergänzen (Bild nach site/img/<image>.webp, Vorschaubild nach site/og/<ogImage>).
// Sitemap, Kopfzeilen, Weiterleitungen und die Übersichtsseite entstehen daraus automatisch.
//
// Inhaltliche Regeln: nur allgemeine Hinweise, keine Dosierungen, keine Diagnosen, immer Verweis auf Tierarzt/Notdienst.

export interface GuideSection {
  h2: string;
  /** Absätze (reiner Text) */
  paragraphs?: string[];
  /** Aufzählung: fett gesetzter Begriff + Erklärung */
  items?: { term: string; text: string }[];
}

export interface Guide {
  slug: string;
  /** <title> (ohne „– PetConnect24“) */
  title: string;
  h1: string;
  description: string;
  /** ISO-Datum */
  published: string;
  updated: string;
  /** Schlüssel in assets.img (site/img/<image>.webp) */
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  /** Datei in site/og/ (1200×630) */
  ogImage: string;
  intro: string[];
  sections: GuideSection[];
  /** Hinweis auf die passende App-Funktion */
  appTip: { title: string; text: string };
}

export const GUIDES_PATH = '/ratgeber/';
export const guidePath = (slug: string): string => `${GUIDES_PATH}${slug}/`;

export const GUIDES: Guide[] = [
  {
    slug: 'weihnachten-hund-katze',
    title: 'Weihnachten mit Hund und Katze: Das ist gefährlich (Checkliste)',
    h1: 'Weihnachten mit Hund und Katze: Das ist gefährlich',
    description:
      'Schokolade, Geflügelknochen, Lametta, Weihnachtsstern: Diese Gefahren lauern an Weihnachten für Hund und Katze – mit Checkliste und was im Notfall zu tun ist.',
    published: '2026-12-03',
    updated: '2026-12-03',
    image: 'ratgeber-weihnachten',
    imageAlt: 'Checkliste: Weihnachtsgefahren für Hund und Katze – Schokolade, Gänse- und Entenknochen, fettige Reste, Lametta und Glaskugeln, Weihnachtsstern und Mistel',
    imageWidth: 800,
    imageHeight: 1200,
    ogImage: 'ratgeber-weihnachten.jpg',
    intro: [
      'Festessen, Plätzchen, Geschenke und ein geschmückter Baum: Für Hunde und Katzen ist Weihnachten spannend – und birgt einige Gefahren, an die man im Trubel leicht nicht denkt.',
      'Hier finden Sie die wichtigsten Risiken im Überblick und was Sie tun sollten, wenn Ihr Tier doch etwas erwischt hat.',
    ],
    sections: [
      {
        h2: 'Essen und Naschereien',
        items: [
          {
            term: 'Schokolade',
            text: 'Enthält Theobromin, das Hunde und Katzen nur sehr langsam abbauen. Je dunkler die Schokolade, desto gefährlicher – Zartbitter- und Backschokolade besonders. Mögliche Anzeichen sind Erbrechen, Durchfall, Unruhe, Herzrasen und Zittern.',
          },
          {
            term: 'Gänse- und Entenknochen',
            text: 'Gekochte oder gebratene Geflügelknochen splittern leicht und können Maul, Speiseröhre und Darm verletzen.',
          },
          {
            term: 'Fettige Reste vom Festessen',
            text: 'Bratenfett, Haut und Soßen belasten Magen und Darm und können bei Hunden eine Entzündung der Bauchspeicheldrüse begünstigen. Soßen enthalten außerdem oft Zwiebeln oder Knoblauch, die für Hund und Katze giftig sind.',
          },
          {
            term: 'Rosinen und Weintrauben',
            text: 'Stecken in Stollen, Plätzchen und Früchtebrot und können bei Hunden schon in kleinen Mengen die Nieren schädigen.',
          },
          {
            term: 'Zuckerfreie Süßigkeiten',
            text: 'Der Süßstoff Xylit (Birkenzucker) ist für Hunde sehr gefährlich – Kaugummis und „zuckerfreie“ Naschereien gehören außer Reichweite.',
          },
        ],
      },
      {
        h2: 'Baum, Deko und Geschenke',
        items: [
          {
            term: 'Lametta und Geschenkbänder',
            text: 'Besonders Katzen spielen gern damit und verschlucken lange Fäden. Die können den Darm gefährlich verletzen. Hängt ein Faden aus Maul oder Po, nicht daran ziehen, sondern direkt zur Tierarztpraxis.',
          },
          {
            term: 'Glaskugeln',
            text: 'Zerbrechen leicht und hinterlassen scharfe Splitter. Unten am Baum besser bruchfesten Schmuck aufhängen und den Baum gegen Umkippen sichern.',
          },
          {
            term: 'Kerzen und Duftöle',
            text: 'Offene Flammen nie unbeaufsichtigt lassen – ein Schwanzwedeln reicht. Ätherische Öle aus Duftlampen können besonders für Katzen schädlich sein.',
          },
        ],
      },
      {
        h2: 'Giftige Pflanzen',
        items: [
          {
            term: 'Weihnachtsstern',
            text: 'Sein Milchsaft reizt Maul, Magen und Darm. Erbrechen, Durchfall und vermehrtes Speicheln sind möglich.',
          },
          {
            term: 'Mistel, Stechpalme und Amaryllis',
            text: 'Ebenfalls giftig für Hund und Katze – Beeren und Blätter sollten nicht erreichbar sein.',
          },
          {
            term: 'Lilien im Blumenstrauß',
            text: 'Für Katzen sehr gefährlich: Schon Blütenstaub oder Wasser aus der Vase können die Nieren schädigen.',
          },
        ],
      },
      {
        h2: 'Was tun, wenn Ihr Tier etwas gefressen hat?',
        items: [
          {
            term: 'Sofort anrufen',
            text: 'Melden Sie sich direkt bei Ihrer Tierarztpraxis oder beim tierärztlichen Notdienst – auch wenn Ihr Tier noch fit wirkt. Manche Vergiftungen zeigen sich erst nach Stunden.',
          },
          {
            term: 'Nichts auf eigene Faust',
            text: 'Lösen Sie kein Erbrechen aus und geben Sie keine Hausmittel, solange die Praxis das nicht ausdrücklich empfiehlt.',
          },
          {
            term: 'Infos sammeln',
            text: 'Was, wie viel und wann? Verpackung oder Pflanzenteil mitnehmen. Das hilft der Praxis bei der Einschätzung.',
          },
        ],
      },
    ],
    appTip: {
      title: 'Im Notfall alles griffbereit',
      text: 'In PetConnect24 hat jedes Tier eine Notfallkarte mit Allergien, laufenden Medikamenten, Chipnummer, Stammpraxis und Notfallkontakt. Praxen und Notdienste in Ihrer Nähe finden Sie direkt in der App.',
    },
  },
];
