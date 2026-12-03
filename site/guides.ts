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
  imageCaption: string;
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
    imageCaption: 'Die Checkliste zum Speichern',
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
  {
    slug: 'silvester-hund-katze',
    title: 'Silvester mit Hund und Katze: So bleibt Ihr Tier entspannt (Checkliste)',
    h1: 'Silvester ohne Stress für Hund und Katze',
    description:
      'Böller, Raketen und Lärm: So bereiten Sie Hund und Katze auf Silvester vor – mit Checkliste für den Abend, die Gassirunde und den Neujahrsmorgen.',
    published: '2026-12-03',
    updated: '2026-12-03',
    image: 'ratgeber-silvester',
    imageAlt: 'Checkliste: Silvester ohne Stress für Hund und Katze – letzte Gassirunde vor der Dunkelheit, Hund an der Leine, Fenster zu, Rückzugsort anbieten, ruhig bleiben, Böllerreste prüfen',
    imageWidth: 800,
    imageHeight: 1200,
    imageCaption: 'Die Checkliste zum Speichern',
    ogImage: 'ratgeber-silvester.jpg',
    intro: [
      'Für viele Hunde und Katzen ist Silvester die anstrengendste Nacht des Jahres. Ihr Gehör ist viel empfindlicher als unseres, und die Knallerei kommt unvorhersehbar und von allen Seiten.',
      'Mit etwas Vorbereitung kommen die meisten Tiere deutlich ruhiger durch die Nacht.',
    ],
    sections: [
      {
        h2: 'In den Tagen davor',
        items: [
          {
            term: 'Rückzugsort einrichten',
            text: 'Ein ruhiger Raum, möglichst ohne Fenster zur Straße, mit Decke, Körbchen oder Transportbox als Höhle. Lassen Sie Ihr Tier den Platz schon vorher kennenlernen.',
          },
          {
            term: 'Angst früh ansprechen',
            text: 'Reagiert Ihr Tier stark auf Knallgeräusche, sprechen Sie rechtzeitig mit Ihrer Tierarztpraxis. Beruhigungsmittel bitte nie auf eigene Faust geben – manche wirken bei Tieren anders als gedacht.',
          },
          {
            term: 'Kennzeichnung prüfen',
            text: 'Ist Ihr Tier gechippt und registriert, und stimmen die Kontaktdaten? Panische Tiere laufen an Silvester besonders oft weg.',
          },
        ],
      },
      {
        h2: 'Am Silvesterabend',
        items: [
          {
            term: 'Letzte Gassirunde vor der Dunkelheit',
            text: 'Gehen Sie die große Runde am Nachmittag, bevor die ersten Böller fliegen.',
          },
          {
            term: 'Hund immer an die Leine',
            text: 'Auch der bravste Hund kann bei einem Knall in Panik flüchten. Am sichersten ist doppelte Sicherung mit Halsband und Geschirr.',
          },
          {
            term: 'Katzen drinnen lassen',
            text: 'Freigänger bleiben über Silvester am besten im Haus, Katzenklappe schließen.',
          },
          {
            term: 'Fenster, Vorhänge und Rollläden zu',
            text: 'Das dämpft Lärm und Lichtblitze. Leise Musik oder der Fernseher können als Geräuschkulisse helfen.',
          },
          {
            term: 'Selbst ruhig bleiben',
            text: 'Ihr Tier orientiert sich an Ihnen. Sprechen Sie ruhig, lassen Sie es Nähe suchen, wenn es möchte – trösten ist erlaubt. Zwingen Sie es aber nicht aus seinem Versteck.',
          },
        ],
      },
      {
        h2: 'Am Neujahrsmorgen',
        items: [
          {
            term: 'Weg auf Böllerreste prüfen',
            text: 'Abgebrannte Böller, Raketenstäbe und Scherben können Pfoten verletzen. Reste enthalten Chemikalien und gehören nicht ins Maul.',
          },
          {
            term: 'Ruhig angehen lassen',
            text: 'Manche Tiere sind am Tag danach noch schreckhaft. Auch am Neujahrstag wird vereinzelt geknallt – Leine bleibt Pflicht.',
          },
        ],
      },
      {
        h2: 'Wenn doch etwas passiert',
        paragraphs: [
          'Ist Ihr Tier verletzt, hat es etwas gefressen oder ist es weggelaufen, zählt jede Minute. Rufen Sie Ihre Tierarztpraxis oder den tierärztlichen Notdienst an. Bei entlaufenen Tieren helfen außerdem das Haustierregister, Tierheime in der Nähe und die örtliche Polizei.',
        ],
      },
    ],
    appTip: {
      title: 'Notfallkarte vorher aktualisieren',
      text: 'In PetConnect24 hat jedes Tier eine Notfallkarte mit Chipnummer, Allergien, Medikamenten, Stammpraxis und Notfallkontakt. Prüfen Sie sie vor Silvester – dann haben Sie im Ernstfall alles griffbereit. Praxen und Notdienste in Ihrer Nähe finden Sie direkt in der App.',
    },
  },
  {
    slug: 'tiersitter-checkliste',
    title: 'Tiersitter über die Feiertage: Checkliste für Hund und Katze',
    h1: 'Tiersitter über die Feiertage: Das muss Ihre Vertretung wissen',
    description:
      'Sie verreisen und jemand anderes versorgt Ihr Tier? Diese Checkliste zeigt, welche Infos Ihr Tiersitter braucht – von Futter und Medikamenten bis zum Notfallkontakt.',
    published: '2026-12-03',
    updated: '2026-12-03',
    image: 'ratgeber-tiersitter',
    imageAlt: 'Checkliste: Feiertage – das braucht dein Tiersitter: Futter, Medikamente, Gassizeiten, Allergien, Stammpraxis und Notdienst, Notfallkontakt, Leine, Transportbox und Schlüssel',
    imageWidth: 800,
    imageHeight: 1200,
    imageCaption: 'Die Checkliste zum Speichern',
    ogImage: 'ratgeber-tiersitter.jpg',
    intro: [
      'Über Weihnachten und Neujahr übernehmen oft Freunde, Familie oder Nachbarn die Versorgung von Hund und Katze. Je besser Ihre Vertretung Bescheid weiß, desto entspannter sind alle – auch Ihr Tier.',
      'Gehen Sie diese Punkte am besten gemeinsam vor der Abreise durch.',
    ],
    sections: [
      {
        h2: 'Versorgung im Alltag',
        items: [
          { term: 'Futter', text: 'Sorte, Menge und Uhrzeiten – und was Ihr Tier auf keinen Fall bekommen darf, zum Beispiel Essensreste vom Festtagstisch.' },
          { term: 'Medikamente', text: 'Was, wann und wie viel genau, so wie es Ihre Tierarztpraxis verordnet hat. Am besten schriftlich, damit nichts doppelt oder gar nicht gegeben wird.' },
          { term: 'Gassizeiten und Gewohnheiten', text: 'Feste Zeiten, bekannte Runden, Eigenheiten an der Leine oder mit anderen Hunden. Bei Katzen: Katzenklo, Freigang ja oder nein, Lieblingsverstecke.' },
          { term: 'Allergien und Besonderheiten', text: 'Unverträglichkeiten, Ängste, Verhalten bei Besuch oder Lärm – besonders wichtig rund um Silvester.' },
        ],
      },
      {
        h2: 'Für den Notfall',
        items: [
          { term: 'Stammpraxis und Notdienst', text: 'Name, Adresse und Telefonnummer Ihrer Tierarztpraxis und des tierärztlichen Notdienstes in der Nähe. Über die Feiertage haben viele Praxen geänderte Öffnungszeiten.' },
          { term: 'Ihre Nummer und ein Notfallkontakt', text: 'Wie sind Sie erreichbar, und wer entscheidet, wenn Sie es nicht sind?' },
          { term: 'Chipnummer', text: 'Falls Ihr Tier wegläuft, hilft die Chipnummer bei der Suche über Haustierregister und Tierheime.' },
        ],
      },
      {
        h2: 'Bereitlegen',
        items: [
          { term: 'Leine, Geschirr und Transportbox', text: 'Gut sichtbar an einem festen Platz – für die Gassirunde und für den Weg zur Praxis.' },
          { term: 'Schlüssel und Vorräte', text: 'Ersatzschlüssel, ausreichend Futter und Medikamente für die ganze Zeit plus ein paar Tage Reserve.' },
        ],
      },
    ],
    appTip: {
      title: 'Alles an einem Ort teilen',
      text: 'In PetConnect24 laden Sie Ihren Tiersitter einfach ein: Tagesplan, Medikamente und Notfallkarte an einem Ort. Für eine kurze Vertretung teilen Sie die wichtigsten Infos auch per Link – ohne dass Ihre Vertretung ein Konto braucht.',
    },
  },
  {
    slug: 'notfallkarte-hund-katze',
    title: 'Notfallkarte für Hund und Katze: Das gehört drauf (Checkliste)',
    h1: 'Notfallkarte für Hund und Katze: Das gehört drauf',
    description:
      'Im Notfall fragt die Tierarztpraxis nach Allergien, Medikamenten und Vorerkrankungen. Diese Checkliste zeigt, was auf die Notfallkarte Ihres Tieres gehört.',
    published: '2026-12-03',
    updated: '2026-12-03',
    image: 'ratgeber-notfallkarte',
    imageAlt: 'Checkliste: Was auf die Notfallkarte deines Tieres gehört – Name, Tierart und Rasse, Telefonnummer, Chipnummer, Allergien und Vorerkrankungen, Medikamente, Stammpraxis, Notfallkontakt – daneben die Notfallkarte in der PetConnect24-App',
    imageWidth: 800,
    imageHeight: 1200,
    imageCaption: 'Die Checkliste zum Speichern',
    ogImage: 'ratgeber-notfallkarte.jpg',
    intro: [
      'Sonntagabend, Ihr Hund hat etwas Unbekanntes gefressen. Am Telefon fragt der Notdienst: Welche Medikamente bekommt er? Hat er Allergien oder Vorerkrankungen? In der Aufregung fällt einem dann oft das Wichtigste nicht ein.',
      'Eine Notfallkarte sammelt diese Angaben an einer Stelle – für Sie, für Ihre Familie und für alle, die Ihr Tier betreuen.',
    ],
    sections: [
      {
        h2: 'Das gehört auf die Notfallkarte',
        items: [
          { term: 'Name, Tierart und Rasse', text: 'Dazu Alter oder Geburtsdatum und, wenn bekannt, das aktuelle Gewicht.' },
          { term: 'Ihre Telefonnummer', text: 'Damit Sie erreichbar sind, wenn jemand anderes mit Ihrem Tier unterwegs ist.' },
          { term: 'Chip- oder Transpondernummer', text: 'Hilft bei der Identifikation, wenn Ihr Tier entlaufen ist oder gefunden wird.' },
          { term: 'Allergien und Vorerkrankungen', text: 'Zum Beispiel Unverträglichkeiten gegen Medikamente, Herz- oder Nierenerkrankungen, Epilepsie.' },
          { term: 'Laufende Medikamente', text: 'Name, Menge und wie oft – so wie verordnet.' },
          { term: 'Stammpraxis mit Telefonnummer', text: 'So kann der Notdienst bei Bedarf Befunde nachfragen.' },
          { term: 'Notfallkontakt', text: 'Eine Person, die entscheiden kann, falls Sie selbst nicht erreichbar sind.' },
        ],
      },
      {
        h2: 'Tipps',
        items: [
          { term: 'Aktuell halten', text: 'Ändern sich Medikamente oder die Praxis, gleich auf der Karte nachtragen.' },
          { term: 'Teilen', text: 'Familie, Tiersitter und Urlaubsbetreuung sollten die Karte ebenfalls haben.' },
          { term: 'Griffbereit', text: 'Auf dem Handy und zusätzlich ausgedruckt, zum Beispiel an der Leine oder in der Transportbox.' },
        ],
      },
      {
        h2: 'Im Notfall',
        paragraphs: [
          'Die Notfallkarte ersetzt keine tierärztliche Untersuchung. Rufen Sie im Notfall sofort Ihre Tierarztpraxis oder den tierärztlichen Notdienst an und halten Sie die Angaben der Karte bereit.',
        ],
      },
    ],
    appTip: {
      title: 'Die Notfallkarte in PetConnect24',
      text: 'In PetConnect24 hat jedes Tier eine Notfallkarte – immer auf dem Handy dabei und auch zum Ausdrucken. Ihre Stammpraxis rufen Sie direkt aus der Karte an, Praxen und Notdienste in Ihrer Nähe finden Sie in der App.',
    },
  },
  {
    slug: 'impfungen-hund-katze',
    title: 'Impfungen bei Hund und Katze: Überblick und Impfpass im Griff',
    h1: 'Impfungen bei Hund und Katze: Was Sie wissen sollten',
    description:
      'Welche Impfungen sind für Hund und Katze üblich, warum Auffrischungen wichtig sind und wie Sie den Überblick über Impfdaten behalten – ohne den Impfpass suchen zu müssen.',
    published: '2026-12-03',
    updated: '2026-12-03',
    image: 'ratgeber-impfungen',
    imageAlt: 'Ein Mann sucht zwischen Papieren und Kabeln nach dem Impfpass, daneben sitzt eine Katze',
    imageWidth: 800,
    imageHeight: 1067,
    imageCaption: '„War das 2023 oder 2024?“ – Der Impfpass ist mal wieder unauffindbar.',
    ogImage: 'ratgeber-impfungen.jpg',
    intro: [
      'Impfungen schützen Hunde und Katzen vor schweren, teils tödlichen Infektionskrankheiten. Damit der Schutz bestehen bleibt, müssen viele Impfungen regelmäßig aufgefrischt werden.',
      'Dieser Überblick ersetzt keine Beratung: Welche Impfungen Ihr Tier braucht und wann, legt Ihre Tierarztpraxis fest – abhängig von Alter, Gesundheit, Lebensweise und Reiseplänen. Sie orientiert sich dabei in Deutschland an den Empfehlungen der Ständigen Impfkommission Veterinärmedizin (StIKo Vet).',
    ],
    sections: [
      {
        h2: 'Übliche Impfungen beim Hund',
        paragraphs: ['Zu den Impfungen, die für alle Hunde empfohlen werden, gehören:'],
        items: [
          { term: 'Staupe', text: 'Schwere Viruserkrankung mit Atemwegs-, Magen-Darm- und Nervensymptomen.' },
          { term: 'Parvovirose', text: 'Hochansteckend und besonders für Welpen gefährlich.' },
          { term: 'Ansteckende Leberentzündung (Hepatitis contagiosa canis)', text: 'Virusinfektion, die vor allem die Leber betrifft.' },
          { term: 'Leptospirose', text: 'Bakterielle Infektion, die auch auf Menschen übertragbar ist.' },
          { term: 'Tollwut', text: 'Für Reisen ins Ausland vorgeschrieben.' },
        ],
      },
      {
        h2: 'Übliche Impfungen bei der Katze',
        items: [
          { term: 'Katzenseuche (Panleukopenie)', text: 'Schwere, oft tödliche Viruserkrankung – auch für reine Wohnungskatzen empfohlen.' },
          { term: 'Katzenschnupfen', text: 'Durch verschiedene Erreger ausgelöste Atemwegserkrankung.' },
          { term: 'Tollwut', text: 'Vor allem für Freigänger und bei Reisen ins Ausland.' },
          { term: 'Leukose (FeLV)', text: 'Je nach Lebensweise, zum Beispiel bei Freigängern mit Kontakt zu anderen Katzen – sprechen Sie Ihre Praxis darauf an.' },
        ],
      },
      {
        h2: 'Grundimmunisierung und Auffrischung',
        paragraphs: [
          'Welpen und Kitten erhalten eine Grundimmunisierung aus mehreren Impfterminen. Danach werden die Impfungen in Abständen aufgefrischt, die vom Impfstoff und der Krankheit abhängen – manche jährlich, andere alle paar Jahre. Die Abstände stehen im Impfpass, und Ihre Praxis sagt Ihnen, wann der nächste Termin ansteht.',
        ],
      },
      {
        h2: 'Reisen ins EU-Ausland',
        paragraphs: [
          'Für Reisen mit Hund oder Katze innerhalb der EU brauchen Sie einen EU-Heimtierausweis, eine Kennzeichnung per Mikrochip und eine gültige Tollwutimpfung. Nach der ersten Tollwutimpfung gilt eine Wartezeit, bevor die Reise möglich ist. Manche Länder verlangen zusätzliche Behandlungen. Planen Sie deshalb rechtzeitig und fragen Sie Ihre Tierarztpraxis.',
        ],
      },
      {
        h2: 'Den Überblick behalten',
        items: [
          { term: 'Impfpass griffbereit', text: 'Er wird bei jedem Termin, bei Reisen und oft auch in der Tierpension verlangt.' },
          { term: '„Gültig bis“ notieren', text: 'So sehen Sie auf einen Blick, wann die nächste Auffrischung fällig ist.' },
          { term: 'Rechtzeitig Termin machen', text: 'Am besten ein paar Wochen vor Ablauf – besonders vor Urlauben.' },
        ],
      },
    ],
    appTip: {
      title: 'Impfungen in PetConnect24',
      text: 'In PetConnect24 tragen Sie jede Impfung mit Impfdatum und „gültig bis“ ein. Sie sehen auf einen Blick, was bald abläuft, und eine Erinnerung meldet sich rechtzeitig. Hat Ihre Tierarztpraxis Zugriff, kann sie Impfungen auch direkt eintragen.',
    },
  },
];
