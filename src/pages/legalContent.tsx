import { FACTS, LEGAL } from '../lib/legal';

// Inhalt von Impressum und Datenschutzerklärung ohne Rahmen, Router und Sprachlogik.
// Wird in der App (Legal.tsx) und für die statischen Seiten am Root (scripts/build-site.mjs) verwendet – ein Text, eine Pflege.
// RECHTLICH PRÜFEN: Beide Texte vor der Einreichung im Play Store prüfen lassen.

const Address = () => (
  <p className="pre">
    {LEGAL.name}
    {'\n'}
    {LEGAL.address}
  </p>
);
const Mail = () => <a className="link" href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>;

export function ImprintBody() {
  return (
    <>
      <h2>Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)</h2>
      <Address />
      {/* Bei Gewerbe/Firma: Rechtsform, Register, USt-ID ergänzen. */}
      <h2>Kontakt</h2>
      <p>E-Mail: <Mail /></p>
      {LEGAL.phone && <p>Telefon: {LEGAL.phone}</p>}
      <h2>Verbraucherstreitbeilegung</h2>
      <p>Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
      <h2>Haftung für Links</h2>
      <p>Diese Website kann Links zu externen Websites Dritter enthalten, auf deren Inhalte wir keinen Einfluss haben. Für diese fremden Inhalte ist stets der jeweilige Anbieter oder Betreiber verantwortlich. Bei Bekanntwerden von Rechtsverletzungen entfernen wir derartige Links umgehend.</p>
      <h2>Kartendaten</h2>
      <p>{FACTS.maps}</p>
      <p>Orte und Postleitzahlen im Ausland: {FACTS.places}.</p>
    </>
  );
}

export function PrivacyBody() {
  return (
    <>
      <p className="muted">Stand: {LEGAL.updated}</p>

      <h2>1. Verantwortlicher</h2>
      <Address />
      <p>E-Mail: <Mail /></p>

      <h2>2. Überblick</h2>
      <p>PetConnect24 ist eine App für Tierhalter:innen und Tierarztpraxen (Abschnitt 16). Es gibt keine Werbung, kein Tracking, keine Analyse-Dienste und keine Cookies zu Werbe- oder Analysezwecken. Der optionale KI-Assistent (Abschnitt 15) ist die einzige Funktion, bei der Ihre Eingaben an einen weiteren Anbieter weitergegeben werden, und nur, wenn Sie ihn selbst benutzen.</p>

      <h2>3. Konto und Inhalte</h2>
      <p>Für Ihr Konto verarbeiten wir Ihre E-Mail-Adresse, Ihren Anzeigenamen und Ihre gewählte Sprache. Dazu kommen die Angaben, die Sie zu Ihren Tieren eintragen – zum Beispiel Tierakte, Medikamente, Termine, Erinnerungen, Notfallkarte, Fotos, Dokumente und Versicherung.</p>
      <p><strong>Willkommens-E-Mail:</strong> Am Tag nach Ihrer Registrierung senden wir Ihnen einmalig eine E-Mail mit Hinweisen zur Einrichtung (zum Beispiel Impfungen eintragen, Benachrichtigungen einschalten, Tierarztpraxis speichern) über {FACTS.mail}. Dafür prüfen wir nur, welche dieser Funktionen Sie schon nutzen; außer Ihrem Anzeigenamen und dem Namen Ihres ersten Tieres enthält die E-Mail keine Angaben aus Ihrem Konto. Rechtsgrundlage ist unser berechtigtes Interesse, Ihnen die Nutzung des Dienstes zu erleichtern (Art. 6 Abs. 1 lit. f DSGVO). Sie können jederzeit über den Abmelde-Link in der E-Mail widersprechen.</p>
      <p>Zweck ist die Bereitstellung der Funktionen der App. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Nutzungsvertrag). Die Daten werden gespeichert, bis Sie Ihr Konto oder den jeweiligen Eintrag löschen.</p>
      <p>Angaben, die Sie mit Familie, Mithalter:innen oder einer Betreuung (Sitter) teilen, sehen nur die Personen, die Sie selbst eingeladen haben.</p>
      {/* RECHTLICH PRÜFEN: Gesundheitsdaten von Tieren sind keine besonderen Kategorien nach Art. 9 DSGVO – Einordnung bestätigen lassen. */}

      <h2>4. Hosting</h2>
      <p>Die Webseite und die App-Dateien liegen bei {FACTS.hosting}. Beim Aufruf verarbeitet der Anbieter automatisch Informationen, die Ihr Browser übermittelt:</p>
      <ul>
        <li>IP-Adresse</li>
        <li>Datum und Uhrzeit des Zugriffs</li>
        <li>aufgerufene Seite und übertragene Datenmenge</li>
        <li>Browsertyp, Betriebssystem und zuvor besuchte Seite (Referrer)</li>
      </ul>
      <p>Zweck ist die sichere Auslieferung der Webseite. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse liegt im sicheren und fehlerfreien Betrieb. Die Logfiles werden nach den Fristen des Anbieters gelöscht. Netlify, Inc. sitzt in den USA; dabei können Daten in die USA übermittelt werden.</p>
      {/* RECHTLICH PRÜFEN: Grundlage der Übermittlung in die USA (z. B. Angemessenheitsbeschluss/Zertifizierung) nennen? */}

      <h2>5. Datenbank und Anmeldung</h2>
      <p>Konto, Anmeldung und Ihre Inhalte werden bei {FACTS.database} gespeichert. Die Daten liegen in Frankfurt am Main. Supabase, Inc. ist ein Unternehmen mit Sitz in den USA.</p>
      {/* RECHTLICH PRÜFEN: Auftragsverarbeitungsvertrag mit Supabase und Hinweis auf möglichen Zugriff aus den USA. */}
      <p>Sie können sich auch freiwillig mit Ihrem Google-Konto anmelden. Dann leitet Ihr Browser Sie zur Anmeldung zu {FACTS.google} weiter. Google teilt uns Ihre E-Mail-Adresse, Ihren Namen und eine Kennung Ihres Google-Kontos mit; Ihr Google-Passwort erhalten wir nie. Google erfährt dabei, dass Sie sich bei PetConnect24 anmelden, und verarbeitet das nach den eigenen Datenschutzhinweisen. Rechtsgrundlage ist die Bereitstellung des Kontos (Art. 6 Abs. 1 lit. b DSGVO). Wer das nicht möchte, meldet sich weiterhin mit E-Mail-Adresse und Passwort an.</p>
      {/* RECHTLICH PRÜFEN: Übermittlung in die USA bei Google (Grundlage) und Verweis auf die Datenschutzhinweise von Google. */}

      <h2>6. Push-Benachrichtigungen</h2>
      <p>Nur wenn Sie sie auf einem Gerät aktivieren. Übertragen über den {FACTS.push} (Google, USA). Die Benachrichtigungen enthalten Tiername, Medikament oder Termin und Uhrzeit; sie werden verschlüsselt übertragen.</p>
      <p>Rechtsgrundlage ist Ihre Einwilligung durch das Aktivieren auf dem Gerät (Art. 6 Abs. 1 lit. a DSGVO). Sie können sie jederzeit unter „Mehr → Benachrichtigungen“ widerrufen.</p>

      <h2>7. Standort und Praxissuche</h2>
      <p>Ihr Standort wird nur nach Ihrem Klick auf „Mein Standort“ für die jeweilige Suche verwendet und nicht gespeichert. Die Praxissuche gibt es für Deutschland, Österreich, die Schweiz, Frankreich und die Niederlande; der gewählte Ort wird nur für die Suche an unsere Datenbank gesendet. Praxisdaten: {FACTS.maps}. Orte und Postleitzahlen im Ausland: {FACTS.places}.</p>

      <h2>8. Lokale Speicherung im Browser</h2>
      <p>Einige Angaben speichert die App im lokalen Speicher Ihres Browsers, weil die jeweilige Funktion sonst nicht möglich ist (§ 25 Abs. 2 Nr. 2 TDDDG):</p>
      <ul>
        <li>Ihre Anmeldung (Sitzung), damit Sie angemeldet bleiben</li>
        <li>die gewählte Sprache (bei der Anmeldung mit Google kurz zwischengespeichert und danach sofort gelöscht)</li>
        <li>die Position der schwebenden KI-Schaltfläche, wenn Sie sie verschieben</li>
        <li>das zuletzt gewählte Tier</li>
        <li>der zuletzt gesuchte Ort bzw. die PLZ in der Praxissuche (kein Standort)</li>
        <li>ein Einladungscode, bis Sie die Einladung nach der Anmeldung annehmen</li>
        <li>die Einstellung „Nicht mehr anzeigen“ beim Hinweis auf Benachrichtigungen</li>
        <li>die Dateien der App, damit sie auch ohne Internet startet</li>
      </ul>
      <p>Sie können diese Einträge jederzeit über die Einstellungen Ihres Browsers löschen.</p>

      <h2>9. Schriftarten</h2>
      <p>Alle Schriftarten sind lokal eingebunden; es wird keine Verbindung zu Google Fonts aufgebaut.</p>

      <h2>10. Kontakt per E-Mail</h2>
      <p>Wenn Sie uns per E-Mail kontaktieren, verarbeiten wir Ihre E-Mail-Adresse und den Inhalt Ihrer Nachricht, um Ihre Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit Ihre Anfrage auf einen Vertrag zielt, im Übrigen Art. 6 Abs. 1 lit. f DSGVO. E-Mails an {LEGAL.email} werden über den Domain-Anbieter Namecheap, Inc. (USA) an ein Postfach bei Google (Gmail) weitergeleitet. Dabei können Daten in die USA übermittelt werden. Wir löschen Ihre Nachricht, sobald sie nicht mehr erforderlich ist, sofern keine gesetzlichen Aufbewahrungspflichten bestehen.</p>

      <h2>11. Konto löschen</h2>
      <p>Sie können die Löschung Ihres Kontos jederzeit anfragen – in der App unter „Mehr → Konto → Konto löschen“ oder per E-Mail an <Mail />.</p>

      <h2>12. Ihre Rechte</h2>
      <p>Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (Art. 21). Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3). Für Anfragen genügt eine E-Mail an {LEGAL.email}.</p>
      <p>Sie können sich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO). Zuständig ist: Der Hessische Beauftragte für Datenschutz und Informationsfreiheit, Gustav-Stresemann-Ring 1, 65189 Wiesbaden.</p>

      <h2>13. Automatisierte Entscheidungen</h2>
      <p>Eine automatisierte Entscheidungsfindung oder ein Profiling im Sinne von Art. 22 DSGVO findet nicht statt. Symptom- oder Medikamentenfunktionen geben keine tierärztliche Diagnose und berechnen keine Dosierungen.</p>

      {/* RECHTLICH PRÜFEN: Speicherdauer für Protokoll und Tickets festlegen und Abschnitt prüfen lassen. */}
      <h2>14. Support-Zugriffe</h2>
      <p>
        Unser Support kann für die Bearbeitung von Anfragen auf Konten zugreifen. Mitarbeitende sehen dabei Ihre E-Mail-Adresse, Ihren Anzeigenamen, das Registrierungsdatum, den Kontostatus sowie Namen und Tierarten Ihrer Tiere. Gesundheitsdaten, Dokumente, Notizen und Rechnungen sind für den Support nicht sichtbar.
      </p>
      <p>
        Mitarbeitende können einen Link zum Zurücksetzen des Passworts an Ihre E-Mail-Adresse senden. Das Passwort sehen sie nicht. Nur Admins können ein Konto sperren oder freigeben, jeweils mit Angabe eines Grundes.
      </p>
      <p>
        Diese Aktionen werden protokolliert: wer gehandelt hat, wann, welches Konto betroffen war, welche Aktion und gegebenenfalls der Grund. Das Protokoll ist nur für Admins einsehbar.
      </p>
      <p>
        Anfragen, die uns per E-Mail erreichen, legen wir als Support-Ticket mit Absender, Betreff, Inhalt und Status an. Interne Notizen sind nur für Mitarbeitende sichtbar.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit Ihre Anfrage auf einen Vertrag zielt, und Art. 6 Abs. 1 lit. f DSGVO für den Schutz vor Missbrauch und die Nachvollziehbarkeit von Eingriffen in Konten. Wie lange Protokolle und Tickets gespeichert werden, ist noch nicht festgelegt.
      </p>

      {/* RECHTLICH PRÜFEN: Einwilligung, Auftragsverarbeitungsvertrag mit Groq, Rechtsgrundlage der Übermittlung in die USA und Aufbewahrungsangaben bestätigen lassen. */}
      <h2>15. KI-Assistent</h2>
      <p>Der KI-Assistent ist optional. Er wird nur aktiv, wenn Sie ihm in der App eine Frage stellen. Er ist kein Tierarzt, stellt keine Diagnosen und nennt keine Dosierungen.</p>
      <p>Wenn Sie eine Frage senden, geht sie über unseren Server bei Supabase (Frankfurt) an {FACTS.ai}. Dieser Anbieter erzeugt die Antwort mit einem KI-Modell. Übermittelt werden:</p>
      <ul>
        <li>Ihre Frage und die letzten Nachrichten des Gesprächs</li>
        <li>wenn Sie ein Tier ausgewählt haben: Name, Tierart, Rasse, Alter, Geschlecht und Allergien, die Namen der laufenden Medikamente sowie je nach Frage weitere Angaben aus der Tierakte (zum Beispiel Medikamentendetails, Impfungen, Gewicht, Laborwerte, Vorerkrankungen oder die Titel hochgeladener Dokumente)</li>
        <li>nur wenn Sie es ausdrücklich hinzufügen: ein Anhang (siehe unten)</li>
      </ul>
      <p>Nicht übermittelt werden Ihre E-Mail-Adresse, Ihr Anzeigename, Ihre Anschrift sowie Fotos und Dokumente, die Sie in der Tierakte gespeichert haben. Für Fragen zu Hunde- und Katzenrassen wird zusätzlich der Rassename an The Dog API bzw. The Cat API gesendet, um öffentliche Rasseninformationen abzurufen.</p>
      <p><strong>Anhänge (Laborbericht, Foto):</strong> Anhänge werden nur nach Ihrer ausdrücklichen Einwilligung bei jedem einzelnen Versand gesendet. Zuvor werden sie auf Ihrem Gerät bereinigt: Namen, Adressen, Telefonnummern, E-Mail-Adressen und ähnliche Angaben werden entfernt, und Sie sehen eine Vorschau, in der Sie weitere Stellen schwärzen können. Bei Fotos wird das Bild neu kodiert, sodass keine versteckten Zusatzdaten (zum Beispiel der Aufnahmeort) mitgehen. Die automatische Erkennung kann nicht alles finden. Prüfen Sie die Vorschau deshalb, bevor Sie senden.</p>
      <p>Wir speichern Ihre Fragen und die Antworten nicht in unserer Datenbank. Gespeichert wird nur ein Zähler, wie oft Sie den Assistenten in den letzten Stunden benutzt haben (Nutzerkennung und Zeitpunkte), um Missbrauch und Kosten zu begrenzen. In unseren Protokollen stehen nur technische Angaben wie Antwortzeit und Fehlercodes, nie der Inhalt. Bei {FACTS.ai} haben wir die Option „Zero Data Retention“ aktiviert; nach Angaben des Anbieters werden Anfragen dort dann nicht gespeichert.</p>
      <p>Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die Sie durch das Stellen der Frage und, bei Anhängen, durch die zusätzliche Bestätigung erteilen. {FACTS.ai} hat seinen Sitz in den USA; dabei werden Daten in die USA übermittelt. Sie können die Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen, indem Sie den Assistenten nicht mehr benutzen. Der Rest der App funktioniert ohne ihn vollständig.</p>
      <p>Die Antworten sind allgemeine Informationen. Bei Notfällen oder gesundheitlichen Sorgen wenden Sie sich bitte immer an eine Tierärztin oder einen Tierarzt.</p>

      {/* RECHTLICH PRÜFEN: Rollenverteilung Praxis/PetConnect24 (Verantwortlicher vs. Auftragsverarbeiter), AVV mit Praxen, Aufbewahrungsfristen. */}
      <h2>16. Tierarztpraxen</h2>
      <p>Tierarztpraxen können ein eigenes Praxis-Konto anlegen. Dieser Abschnitt gilt für Tierhalter:innen, die ihre Tierakte einer Praxis freigeben, und für Personen, die in einer Praxis mit PetConnect24 arbeiten.</p>
      <p><strong>Freigabe durch Sie:</strong> Eine Praxis sieht die Akte Ihres Tieres nur, wenn Sie das selbst veranlassen – indem Sie der Praxis den Praxis-Code aus der Tierakte geben oder eine Zugriffsanfrage der Praxis in der App annehmen. Die Praxis sieht dann Stammdaten, Impfungen, Gewicht, Medikation und Vorgeschichte des freigegebenen Tieres sowie Ihren Anzeigenamen und, falls hinterlegt, Ihre Telefonnummer. Nicht sichtbar sind Ihre Notizen, Dokumente, Fotos, Versicherungsdaten, Betreuungs-Links und Ihre E-Mail-Adresse. Sie können die Freigabe jederzeit unter „Tierakte → Praxen mit Zugriff“ entziehen; danach sieht die Praxis die Akte nicht mehr. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).</p>
      <p><strong>Einträge der Praxis:</strong> Eine Praxis mit Freigabe kann in der Akte Ihres Tieres Impfungen, Befunde und Behandlungen, Medikamente und Gewichte eintragen, Stammdaten (Name, Rasse, Geschlecht, Geburtsdatum, Transponder, Allergien) berichtigen, von Ihnen eingetragene Impfungen bestätigen und die Vorgeschichte ergänzen. Sie sehen diese Einträge sofort; sie sind als Eintrag der Praxis gekennzeichnet und können nur von der Praxis geändert werden. Zu jedem Eintrag speichern wir, welche Praxis und welche Person ihn wann angelegt hat. Korrekturen und Stornierungen werden mit Grund protokolliert; stornierte Einträge verschwinden aus Ihrer Tierakte, bleiben aber für die Nachvollziehbarkeit gespeichert. Stellt eine Praxis den digitalen Impfnachweis aus, speichern wir dazu Praxis, Person und Zeitpunkt; der Nachweis zeigt die Impfungen Ihres Tieres und ersetzt nicht den EU-Heimtierausweis. Entziehen Sie die Freigabe, bleiben die bisherigen Einträge der Praxis in Ihrer Tierakte erhalten; die Praxis kann dann nichts mehr lesen oder ändern. Wenn Sie Benachrichtigungen aktiviert haben, erhalten Sie einen Hinweis, sobald eine Praxis die Akte ergänzt – ohne Inhalt des Eintrags; das lässt sich unter „Mehr → Benachrichtigungen“ abschalten.</p>
      <p><strong>Aufnahme durch die Praxis:</strong> Eine Praxis kann Sie und Ihr Tier bei PetConnect24 anlegen und Sie per E-Mail einladen. Dafür gibt die Praxis Ihren Namen, Ihre E-Mail-Adresse, optional Ihre Telefonnummer und die Stammdaten Ihres Tieres (Name, Tierart, Rasse, Geschlecht, Geburtsdatum, Transponder, Gewicht) ein. Wir speichern diese Angaben als Einladung und senden Ihnen eine E-Mail mit einem Einladungscode über {FACTS.mail}. Gesundheitsdaten kann die Praxis erst eintragen, nachdem Sie in der App ausdrücklich eingewilligt haben (Art. 6 Abs. 1 lit. a DSGVO); mit der Annahme wird das Tier in Ihrem Konto angelegt und die Praxis erhält die Freigabe, die Sie jederzeit entziehen können. Den Zeitpunkt Ihrer Einwilligung speichern wir. Lehnen Sie ab, zieht die Praxis die Einladung zurück oder läuft sie nach 30 Tagen ab, löschen wir die Angaben spätestens 90 Tage danach.</p>
      <p><strong>Zugriffsanfragen:</strong> Fragt eine Praxis den Zugriff an, gibt sie dafür Ihre E-Mail-Adresse ein. Wir speichern die Anfrage mit dieser Adresse und einem optionalen Hinweis der Praxis für 30 Tage. Die Praxis erfährt nicht, ob zu der Adresse ein Konto besteht; sie sieht nur, ob und für wie viele Tiere Sie die Anfrage angenommen haben.</p>
      <p><strong>Praxis-Konten und Mitarbeitende:</strong> Für ein Praxis-Konto verarbeiten wir den Namen der Praxis, Anschrift, Telefon, E-Mail, Website, Sprechzeiten und die Angaben zum Angebot (behandelte Tierarten, Leistungen, Fachtitel, Sprachen, Ausstattung). Diese Angaben erscheinen nach unserer Freischaltung im öffentlichen Praxisverzeichnis der App. Für Mitarbeitende der Praxis verarbeiten wir E-Mail-Adresse, Anzeigenamen, Sprache und Rolle; die Praxisleitung lädt sie per E-Mail ein. Handlungen in der Praxis (Einladungen, Rollenänderungen, Freigaben, Code-Einlösungen) werden mit Zeitpunkt und handelnder Person protokolliert; das Protokoll sieht die Praxisleitung. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO.</p>
      <p><strong>Nachweis von Fachtitelbezeichnungen:</strong> Eine Praxis kann freiwillig die Urkunde der Tierärztekammer hochladen, um einen angegebenen Fachtitel bestätigen zu lassen. Die Datei liegt in einem geschützten Speicher bei Supabase (Frankfurt) und ist nur für die Praxisleitung und unsere Admins sichtbar. Ein PDF mit Textinhalt gleichen wir automatisch und ohne KI-Dienst mit dem angegebenen Titel und Namen ab. Ein Foto oder Scan wird – sofern ein Bildmodell eingerichtet ist – an {FACTS.ai} übermittelt, das die sichtbaren Angaben (Titel, Name, ausstellende Stelle, Datum) ausliest; es gilt Abschnitt 15 entsprechend. Die Entscheidung trifft immer eine Person bei uns. Nach der Entscheidung löschen wir die Datei; gespeichert bleiben nur das Ergebnis, der Zeitpunkt und der Grund. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO für die Praxis und Art. 6 Abs. 1 lit. f DSGVO für den Schutz der Tierhalter:innen vor falschen Titelangaben.</p>

      <h2>17. Änderungen</h2>
      <p>Wir passen diese Datenschutzerklärung an, wenn sich die App oder die rechtlichen Anforderungen ändern.</p>
    </>
  );
}
