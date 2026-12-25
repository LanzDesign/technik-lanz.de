// KI- und Automatisierungsseiten von technik-lanz.de (Hauptangebot ab Dezember 2026).
// Regeln: keine erfundenen Referenzen, Kundenzahlen, Preise oder Ergebnisse. Unbelegtes nur als <!-- TODO --> markieren.
import { KI_STAND as D, type Crumb, type Seite } from './basis'
import { ORTSLISTE } from './orte'

const L: Crumb = { name: 'KI & Automatisierung', path: '/ki-automatisierung/' }
const GEBIET = 'Lahr, Offenburg und Ortenau'

const link = (p: string, t: string) => `<a href="${p}">${t}</a>`

export const kiSeiten: Seite[] = [
  // ───────────────────────── Leistungen: Übersicht ─────────────────────────
  {
    path: '/ki-automatisierung/', typ: 'hub', stand: D, prio: 0.95, service: 'KI und Automatisierung', gebiet: GEBIET, icon: 'ki',
    title: 'KI Automatisierung Ortenau: Beratung & Umsetzung | Technik-Lanz',
    description: 'KI und Automatisierung für Betriebe in Lahr, Offenburg und der Ortenau: Prozesse prüfen, Routinearbeit abgeben, KI sicher einführen. Erstgespräch kostenlos.',
    h1: 'KI und Automatisierung für Unternehmen in der Ortenau',
    kurz: 'Alle Leistungen', teaser: 'Beratung, Workflows, Assistenten, Schulung', crumbs: [L],
    weiter: ['/ki-automatisierung-beispiele/', '/ki-automatisierung-kosten/', '/ki-datenschutz/'],
    kern: [
      'Erst den Ablauf verstehen, dann entscheiden, ob KI, ein einfacher Workflow oder gar nichts sinnvoll ist.',
      'Kleine Pilotprojekte statt Großprojekt: Nutzen sehen, bevor es teuer wird.',
      'Datenschutz von Anfang an mitgedacht, mit klaren Regeln für Ihr Team.',
    ],
    inhalt: `
<p class="lead">Angebote schreiben, E-Mails sortieren, Rechnungen ablegen, Anfragen beantworten: In vielen Betrieben frisst Routinearbeit Stunden, die für Kunden und Aufträge fehlen. Ich helfe Unternehmen in Lahr, Offenburg und der gesamten Ortenau, diese Arbeit mit KI und Automatisierung zu verkleinern – pragmatisch, verständlich und mit Blick auf den Datenschutz.</p>

<div class="antwort"><p class="antwort-frage">Wer bietet KI-Beratung und Automatisierung in der Ortenau an?</p>
<p>Technik-Lanz von Daniel Lanz aus Lahr berät Unternehmen in Lahr, Offenburg und im gesamten Ortenaukreis zu KI und Automatisierung: vom Prozess-Check über automatisierte Abläufe und KI-Assistenten bis zur Schulung des Teams. Das erste Gespräch am Telefon ist kostenlos, eine Rückmeldung kommt werktags innerhalb von 24 Stunden.</p></div>

{{kontakt:ki}}

<h2>Leistungen im Überblick</h2>
<div class="karten">
  <a class="karte" href="/ki-beratung/"><strong>KI-Beratung</strong><span>Prozess-Check: Wo spart KI in Ihrem Betrieb wirklich Zeit?</span></a>
  <a class="karte" href="/prozessautomatisierung/"><strong>Prozessautomatisierung</strong><span>Workflows, die Daten übergeben, Aufgaben anstoßen und erinnern</span></a>
  <a class="karte" href="/dokumente-e-mails-automatisieren/"><strong>E-Mails &amp; Dokumente</strong><span>Rechnungen, Anfragen und Angebote halbautomatisch abwickeln</span></a>
  <a class="karte" href="/ki-assistent-chatbot/"><strong>KI-Assistent &amp; Chatbot</strong><span>Antworten auf Standardfragen, rund um die Uhr, mit Übergabe an Sie</span></a>
  <a class="karte" href="/ki-schulung/"><strong>KI-Schulung</strong><span>Workshop für Ihr Team: sicher und sinnvoll mit KI arbeiten</span></a>
</div>

<h2>So arbeite ich</h2>
<ol>
  <li><strong>Erstgespräch (kostenlos):</strong> Wir sprechen 10 bis 15 Minuten über Ihren Alltag und die Aufgaben, die am meisten Zeit kosten.</li>
  <li><strong>Prozess-Check:</strong> Ich sehe mir die Abläufe an und bewerte, was sich lohnt: Aufwand, Nutzen, Risiko, Datenschutz.</li>
  <li><strong>Kleiner Pilot:</strong> Wir starten mit einem überschaubaren Ablauf. Sie sehen früh, ob es funktioniert, und entscheiden dann über mehr.</li>
  <li><strong>Betrieb und Pflege:</strong> Ich erkläre Ihrem Team, wie alles funktioniert, und bleibe Ansprechpartner, wenn sich etwas ändert.</li>
</ol>

<h2>Wenn Standardwerkzeuge nicht reichen</h2>
<p>Manche Abläufe lassen sich nicht mit fertigen Werkzeugen abbilden. Dann entwickle ich eine maßgeschneiderte Lösung: Webanwendung, Schnittstelle oder KI-Funktion in Ihrer Software. Mehr dazu unter ${link('/softwareentwicklung/', 'individuelle Softwareentwicklung')}.</p>

<h2>Für wen ist das gedacht?</h2>
<p>Für kleine und mittlere Unternehmen, Handwerksbetriebe, Büros, Kanzleien, Praxen-Verwaltungen und Selbstständige, die keine eigene IT-Abteilung haben. Mehr dazu auf den Seiten ${link('/ki-fuer-handwerksbetriebe/', 'KI für Handwerksbetriebe')} und ${link('/ki-fuer-buero-und-dienstleister/', 'KI für Büros und Dienstleister')}.</p>

<h2 id="einsatzgebiet">Einsatzgebiet</h2>
<p>Mein Sitz ist <strong>Lahr</strong>. Beratung, Workshops und Einrichtung sind in <strong>${link('/ki-automatisierung-lahr/', 'Lahr')}</strong>, <strong>${link('/ki-automatisierung-offenburg/', 'Offenburg')}</strong> und im übrigen <strong>${link('/ki-automatisierung-ortenau/', 'Ortenaukreis')}</strong> möglich – vor Ort oder per Videocall. Vieles lässt sich ohnehin aus der Ferne einrichten, sodass auch Betriebe außerhalb der Ortenau ansprechbar sind.</p>
`,
    faq: [
      ['Für welche Betriebe lohnt sich KI-Automatisierung?', 'Für Betriebe mit wiederkehrenden Aufgaben, die immer ähnlich ablaufen: Anfragen beantworten, Rechnungen erfassen, Angebote schreiben, Termine bestätigen. Je häufiger und gleichförmiger eine Aufgabe ist, desto eher lohnt sich Automatisierung.'],
      ['Muss ich dafür meine Software wechseln?', 'In der Regel nicht. Ich setze bei Ihren vorhandenen Programmen an (E-Mail, Kalender, Tabellen, Buchhaltung, Branchensoftware) und verbinde sie, soweit diese Schnittstellen anbieten.'],
      ['Wie startet man am besten?', 'Mit einem einzelnen, klar abgegrenzten Ablauf als Pilot. Das senkt das Risiko, zeigt den Nutzen schnell und liefert die Grundlage für die Entscheidung, ob und wo es weitergeht.'],
      ['Arbeiten Sie nur in der Ortenau?', 'Der Schwerpunkt liegt auf Lahr, Offenburg und der Ortenau, wo auch Termine vor Ort möglich sind. Vieles lässt sich per Videocall und Fernzugriff erledigen.'],
    ],
  },

  // ───────────────────────── KI-Beratung ─────────────────────────
  {
    path: '/ki-beratung/', typ: 'leistung', stand: D, prio: 0.9, service: 'KI-Beratung', gebiet: GEBIET, icon: 'ki',
    title: 'KI-Beratung für Unternehmen in der Ortenau | Technik-Lanz',
    description: 'KI-Beratung für kleine und mittlere Betriebe in Lahr, Offenburg und der Ortenau: Prozess-Check, Prioritäten, Tool-Auswahl, Datenschutz. Erstgespräch kostenlos.',
    h1: 'KI-Beratung: herausfinden, wo KI in Ihrem Betrieb Zeit spart',
    kurz: 'KI-Beratung', teaser: 'Prozess-Check, Prioritäten, Tool-Auswahl', crumbs: [L, { name: 'KI-Beratung', path: '/ki-beratung/' }],
    weiter: ['/prozessautomatisierung/', '/ki-schulung/', '/ki-datenschutz/'],
    inhalt: `
<p class="lead">„Wir müssten mal was mit KI machen“ – aber was genau? Die KI-Beratung beantwortet diese Frage für Ihren Betrieb: Wo steckt Routinearbeit, die sich abgeben lässt, welche Werkzeuge passen dazu und was sollten Sie lieber lassen?</p>

<div class="antwort"><p class="antwort-frage">Was beinhaltet eine KI-Beratung bei Technik-Lanz?</p>
<p>Eine Bestandsaufnahme Ihrer Abläufe, eine Bewertung nach Aufwand, Nutzen und Risiko, eine Empfehlung passender Werkzeuge sowie ein Datenschutz-Check der Grundlagen. Am Ende steht eine kurze Prioritätenliste: was sich zuerst lohnt, was später kommt und was Sie sich sparen können.</p></div>

{{kontakt:ki}}

<h2>Was Sie bekommen</h2>
<ul>
  <li><strong>Prozess-Check:</strong> Wir gehen gemeinsam durch Ihren Arbeitsalltag und finden die Aufgaben, die wiederkehren, viel Zeit kosten und nach festen Regeln ablaufen.</li>
  <li><strong>Bewertung:</strong> Jeder Kandidat wird nach Aufwand, erwartetem Nutzen, Fehlerrisiko und Datenschutz eingeordnet.</li>
  <li><strong>Werkzeug-Empfehlung:</strong> Welche KI-Dienste und Automatisierungswerkzeuge passen zu Ihrer Größe, Ihrem Budget und Ihren Daten? Ohne Bindung an einen bestimmten Hersteller.</li>
  <li><strong>Prioritätenliste:</strong> Eine verständliche Übersicht mit Reihenfolge, grober Aufwandsschätzung und den Voraussetzungen.</li>
  <li><strong>Regeln fürs Team:</strong> Eine kurze Orientierung, welche Daten in KI-Dienste dürfen und welche nicht (siehe ${link('/ki-datenschutz/', 'KI und Datenschutz')}).</li>
</ul>

<h2>Was ich bewusst nicht verspreche</h2>
<p>KI ist kein Allheilmittel. Manche Aufgaben sind zu selten, zu unklar oder zu heikel, um sie zu automatisieren. Wenn eine Tabelle, eine Vorlage oder ein geänderter Ablauf das Problem besser löst, sage ich das. Konkrete Einsparungen nenne ich erst, wenn ich Ihre Abläufe kenne, und dann als Schätzung, nicht als Garantie.</p>

<h2>Ablauf</h2>
<ol>
  <li>Kurzes Telefonat (kostenlos, 10–15 Minuten): Worum geht es, was ist der größte Zeitfresser?</li>
  <li>Termin vor Ort in Lahr, Offenburg oder der Ortenau oder per Videocall für den Prozess-Check.</li>
  <li>Auswertung mit Prioritätenliste und Angebot für die Umsetzung des ersten Piloten – nach Aufwand oder als Festpreis.</li>
</ol>
<p>Die Umsetzung übernehme ich auf Wunsch selbst: ${link('/prozessautomatisierung/', 'Prozessautomatisierung')}, ${link('/dokumente-e-mails-automatisieren/', 'E-Mails und Dokumente')} oder ein ${link('/ki-assistent-chatbot/', 'KI-Assistent')}.</p>
`,
    faq: [
      ['Was kostet eine KI-Beratung?', 'Das hängt vom Umfang ab. Das erste Gespräch am Telefon ist kostenlos. Danach erhalten Sie ein Angebot vorab, entweder nach Aufwand oder als vereinbarten Festpreis. Die Kostenfaktoren stehen auf der Seite KI-Automatisierung Kosten.'],
      ['Brauche ich Vorwissen über KI?', 'Nein. Ich erkläre alles ohne Fachchinesisch. Sie kennen Ihren Betrieb, ich bringe die technische Seite mit.'],
      ['Wie lange dauert ein Prozess-Check?', 'Für einen kleinen Betrieb reichen oft ein bis zwei Termine. Den genauen Zeitbedarf klären wir im Erstgespräch.'],
    ],
  },

  // ───────────────────────── Prozessautomatisierung ─────────────────────────
  {
    path: '/prozessautomatisierung/', typ: 'leistung', stand: D, prio: 0.9, service: 'Prozessautomatisierung', gebiet: GEBIET, icon: 'automatik',
    title: 'Prozessautomatisierung für kleine Betriebe | Technik-Lanz',
    description: 'Prozessautomatisierung in Lahr, Offenburg und der Ortenau: Workflows verbinden Ihre Programme, übergeben Daten und erinnern automatisch. Mit Pilot und Einweisung.',
    h1: 'Prozessautomatisierung: Workflows statt Handarbeit',
    kurz: 'Prozessautomatisierung', teaser: 'Programme verbinden, Aufgaben anstoßen', crumbs: [L, { name: 'Prozessautomatisierung', path: '/prozessautomatisierung/' }],
    weiter: ['/dokumente-e-mails-automatisieren/', '/ki-automatisierung-beispiele/', '/ki-automatisierung-kosten/'],
    inhalt: `
<p class="lead">Wenn dieselben Daten in drei Programme getippt werden oder jede Anfrage von Hand weitergeleitet wird, ist das ein Fall für einen Workflow: Ein Ereignis löst automatisch eine Kette von Schritten aus – ohne dass jemand daran denken muss.</p>

<div class="antwort"><p class="antwort-frage">Was ist Prozessautomatisierung?</p>
<p>Bei der Prozessautomatisierung verbinden Werkzeuge Ihre vorhandenen Programme und erledigen wiederkehrende Schritte selbstständig. Zum Beispiel: Geht eine Anfrage per Formular ein, wird sie im Kundenverzeichnis angelegt, eine Bestätigung verschickt und eine Aufgabe für Sie erstellt. KI kommt dazu, wenn Texte gelesen oder formuliert werden müssen.</p></div>

{{kontakt:ki}}

<h2>Typische Abläufe</h2>
<ul>
  <li><strong>Anfrage eingegangen:</strong> Kontakt erfassen, Eingangsbestätigung senden, Aufgabe und Termin anlegen.</li>
  <li><strong>Auftrag abgeschlossen:</strong> Rechnung anstoßen, Bewertungsbitte nach einigen Tagen versenden, Unterlagen ablegen.</li>
  <li><strong>Formulare und Tabellen:</strong> Eingaben prüfen und an die richtige Stelle übertragen, statt abzutippen.</li>
  <li><strong>Erinnerungen:</strong> Fristen, Wartungstermine und offene Angebote melden sich selbst.</li>
  <li><strong>Berichte:</strong> Wöchentliche Zahlenübersicht automatisch aus Ihren Daten zusammenstellen.</li>
</ul>

<h2>Womit gearbeitet wird</h2>
<p>Je nach Aufgabe kommen etablierte Automatisierungswerkzeuge wie n8n, Make oder Microsoft Power Automate zum Einsatz, kombiniert mit KI-Diensten, wo Texte verstanden oder verfasst werden sollen. Sind Ihre Daten besonders sensibel, kann ein Werkzeug auch auf einem eigenen Server in Deutschland laufen, statt in der Cloud eines Dritten. Welche Lösung passt, entscheide ich mit Ihnen anhand von Aufwand, Kosten und Datenschutz – nicht nach Vorliebe für ein Produkt.</p>

<h2>Wann sich ein Workflow lohnt</h2>
<ul>
  <li>Die Aufgabe kommt <strong>regelmäßig</strong> vor, mindestens wöchentlich.</li>
  <li>Sie läuft nach <strong>erkennbaren Regeln</strong> ab, auch wenn gelegentlich Ausnahmen nötig sind.</li>
  <li>Fehler beim Abtippen oder Vergessen kosten Sie Zeit oder Geld.</li>
</ul>
<p>Eine Rechenhilfe finden Sie auf der Seite ${link('/ki-automatisierung-kosten/', 'KI-Automatisierung: Kosten und Wirtschaftlichkeit')}.</p>

<h2>Wie wir vorgehen</h2>
<ol>
  <li><strong>Ablauf aufzeichnen:</strong> Wir halten fest, wer was wann tut und wo Daten entstehen.</li>
  <li><strong>Pilot bauen:</strong> Ein Ablauf wird umgesetzt und mit echten Fällen getestet. Kritische Schritte bleiben zunächst in Ihrer Hand (Freigabe per Klick).</li>
  <li><strong>Einweisung und Dokumentation:</strong> Sie erhalten eine verständliche Beschreibung, was der Workflow macht und was bei einer Störung zu tun ist.</li>
  <li><strong>Pflege:</strong> Programme ändern sich. Auf Wunsch halte ich die Abläufe aktuell.</li>
</ol>
`,
    faq: [
      ['Brauche ich dafür spezielle Software?', 'Der Workflow verbindet Programme, die Sie bereits nutzen. Dazu kommt das Automatisierungswerkzeug selbst, dessen Kosten ich vorab nenne (Lizenz, Cloud oder eigener Server).'],
      ['Was passiert, wenn ein Workflow ausfällt?', 'Workflows werden so gebaut, dass Fehler gemeldet werden und nichts stillschweigend verloren geht. Sie erhalten eine Beschreibung, was in dem Fall zu tun ist, und ich unterstütze bei der Behebung.'],
      ['Kann ich Abläufe später selbst ändern?', 'Einfache Anpassungen sind oft möglich. Ich zeige Ihnen bei der Einweisung, was Sie selbst ändern können und wo Hilfe sinnvoll ist.'],
    ],
  },

  // ───────────────────────── E-Mails & Dokumente ─────────────────────────
  {
    path: '/dokumente-e-mails-automatisieren/', typ: 'leistung', stand: D, prio: 0.85, service: 'E-Mails und Dokumente automatisieren', gebiet: GEBIET, icon: 'dokument',
    title: 'E-Mails, Rechnungen & Angebote automatisieren | Technik-Lanz',
    description: 'E-Mails sortieren, Rechnungen auslesen, Angebote aus Vorlagen erstellen: Dokumentenflut mit KI eindämmen. Für Betriebe in Lahr, Offenburg und der Ortenau.',
    h1: 'E-Mails, Rechnungen und Angebote halbautomatisch erledigen',
    kurz: 'E-Mails & Dokumente', teaser: 'Posteingang, Rechnungen, Angebote', crumbs: [L, { name: 'E-Mails & Dokumente', path: '/dokumente-e-mails-automatisieren/' }],
    weiter: ['/prozessautomatisierung/', '/ki-datenschutz/', '/ki-assistent-chatbot/'],
    inhalt: `
<p class="lead">Postfach voll, Rechnungen als PDF in zehn Ordnern, Angebote jedes Mal neu getippt: Hier steckt oft das größte Zeitpotenzial. Moderne KI kann Texte lesen, Daten herausziehen und Antworten vorformulieren – Sie behalten die Kontrolle und geben frei.</p>

<div class="antwort"><p class="antwort-frage">Kann KI E-Mails und Rechnungen automatisch bearbeiten?</p>
<p>Ja, in Teilen: KI kann eingehende E-Mails nach Thema sortieren, Antwortentwürfe vorschlagen, Rechnungsdaten aus PDFs auslesen und in Ihre Ablage oder Buchhaltung übergeben. Wichtig ist, dass ein Mensch Ergebnisse stichprobenartig oder bei Unsicherheit prüft – KI macht Fehler.</p></div>

{{kontakt:ki}}

<h2>Was sich gut umsetzen lässt</h2>
<ul>
  <li><strong>Posteingang ordnen:</strong> Anfragen, Rechnungen, Werbung und interne Mails automatisch einsortieren und Wichtiges markieren.</li>
  <li><strong>Antwortentwürfe:</strong> Standardfragen (Öffnungszeiten, Ablauf, Unterlagen) vorformulieren. Sie lesen, ändern und senden.</li>
  <li><strong>Eingangsrechnungen:</strong> Rechnungsdaten auslesen, benennen, ablegen und an die Buchhaltung übergeben, soweit eine Schnittstelle oder ein Import vorhanden ist.</li>
  <li><strong>Angebote und Schreiben:</strong> Aus Stichpunkten und Ihren Vorlagen ein fertiges Angebot erzeugen, mit Ihren Texten und Preisen.</li>
  <li><strong>Zusammenfassungen:</strong> Lange E-Mail-Verläufe, Protokolle oder Verträge auf das Wesentliche kürzen.</li>
</ul>

<h2>Grenzen und Sicherheit</h2>
<ul>
  <li><strong>Mensch prüft:</strong> Zahlen, Beträge und rechtlich relevante Texte werden freigegeben, nicht blind übernommen.</li>
  <li><strong>Datenschutz:</strong> Personenbezogene Daten gehören nur in Dienste, mit denen ein passender Vertrag zur Auftragsverarbeitung besteht. Mehr dazu unter ${link('/ki-datenschutz/', 'KI und Datenschutz')}.</li>
  <li><strong>Schlechte Vorlagen:</strong> KI verstärkt, was da ist. Unordentliche Ablage oder unklare Preise klären wir zuerst.</li>
</ul>

<h2>Einstieg</h2>
<p>Ich empfehle, mit einer Sorte Dokument zu beginnen, zum Beispiel den Eingangsrechnungen. Nach wenigen Wochen sehen Sie, wie viel Zeit es spart, und wir erweitern dort, wo es sich lohnt.</p>
`,
    faq: [
      ['Liest die KI alle meine E-Mails?', 'Nur die, die Sie dafür freigeben. Welche Postfächer und Ordner angebunden werden, legen wir gemeinsam fest. Auf Wunsch läuft die Verarbeitung ohne Weitergabe an Dritte.'],
      ['Funktioniert das mit meiner Buchhaltungssoftware?', 'Das hängt davon ab, ob Ihr Programm einen Import oder eine Schnittstelle anbietet. Das prüfe ich vor dem Angebot.'],
      ['Wie zuverlässig ist das Auslesen von Rechnungen?', 'Bei sauberen Rechnungen sehr gut, bei Scans und ungewöhnlichen Layouts weniger. Deshalb werden unsichere Fälle zur Prüfung markiert, statt automatisch übernommen.'],
    ],
  },

  // ───────────────────────── KI-Assistent / Chatbot ─────────────────────────
  {
    path: '/ki-assistent-chatbot/', typ: 'leistung', stand: D, prio: 0.85, service: 'KI-Assistent und Chatbot', gebiet: GEBIET, icon: 'chat',
    title: 'KI-Chatbot & Assistent für Ihre Website | Technik-Lanz',
    description: 'KI-Chatbot für Website und Kundenanfragen: beantwortet Standardfragen rund um die Uhr auf Basis Ihrer Inhalte und übergibt an Sie. Für Betriebe in der Ortenau.',
    h1: 'KI-Assistent und Chatbot: Antworten rund um die Uhr, Übergabe an Sie',
    kurz: 'KI-Assistent & Chatbot', teaser: 'Standardfragen beantworten, Anfragen vorsortieren', crumbs: [L, { name: 'KI-Assistent & Chatbot', path: '/ki-assistent-chatbot/' }],
    weiter: ['/dokumente-e-mails-automatisieren/', '/ki-datenschutz/', '/ki-automatisierung-beispiele/'],
    inhalt: `
<p class="lead">Wie sind die Öffnungszeiten? Machen Sie auch Kleinaufträge? Was brauche ich für ein Angebot? Auf solche Fragen antworten Sie täglich. Ein KI-Assistent kann das übernehmen und Anfragen so vorsortieren, dass Sie nur noch ansehen, was wirklich Ihre Aufmerksamkeit braucht.</p>

<div class="antwort"><p class="antwort-frage">Was kann ein KI-Chatbot für ein kleines Unternehmen leisten?</p>
<p>Ein gut eingerichteter Chatbot beantwortet Standardfragen auf Basis Ihrer eigenen Informationen (Leistungen, Ablauf, Preise, Einsatzgebiet), nimmt Anfragen strukturiert auf und leitet sie an Sie weiter. Er ersetzt kein Gespräch, sondern entlastet davor und danach.</p></div>

{{kontakt:ki}}

<h2>Aufbau</h2>
<ul>
  <li><strong>Eigene Wissensbasis:</strong> Der Assistent antwortet nur aus den Inhalten, die Sie freigeben, nicht aus dem Internet-Allgemeinwissen. Das senkt das Risiko erfundener Antworten.</li>
  <li><strong>Klare Grenzen:</strong> Bei Preisen, Terminen und Beschwerden verweist er auf Sie oder nimmt die Anfrage mit Kontaktdaten auf.</li>
  <li><strong>Übergabe:</strong> Anfragen landen als strukturierte E-Mail oder Eintrag bei Ihnen: Name, Anliegen, Dringlichkeit.</li>
  <li><strong>Kennzeichnung:</strong> Besucher sehen, dass sie mit einem KI-System sprechen.</li>
</ul>

<h2>Wo ein Chatbot nichts bringt</h2>
<p>Wenn kaum Anfragen eingehen oder jede Anfrage individuell ist, lohnt sich ein Chatbot nicht. Dann ist ein gutes Kontaktformular mit einigen gezielten Fragen die bessere Lösung. Auch das ergibt sich aus der ${link('/ki-beratung/', 'KI-Beratung')}.</p>

<h2>Datenschutz</h2>
<p>Ein Chatbot verarbeitet Texte, in denen Besucher Namen oder Kontaktdaten angeben können. Deshalb gehören eine Datenschutzinformation, ein geeigneter Dienstleister mit Vertrag zur Auftragsverarbeitung und eine sparsame Datenspeicherung dazu. Die Grundlagen stehen im Ratgeber ${link('/ki-datenschutz/', 'KI und Datenschutz')}.</p>
`,
    faq: [
      ['Kann der Chatbot falsche Auskünfte geben?', 'Das Risiko lässt sich verringern, aber nicht ganz ausschließen. Deshalb antwortet der Assistent nur auf Basis freigegebener Inhalte, vermeidet verbindliche Zusagen und übergibt bei Unsicherheit an Sie.'],
      ['Läuft der Chatbot auf meiner bestehenden Website?', 'In der Regel ja, als eingebettetes Fenster. Das prüfe ich vorab für Ihr Website-System.'],
      ['Gibt es Alternativen zum Chatbot?', 'Ja: ein gut gemachtes Formular, ein automatischer Eingangsbestätigungs-Workflow oder eine FAQ-Seite. Welche Variante passt, klären wir im Erstgespräch.'],
    ],
  },

  // ───────────────────────── KI-Schulung ─────────────────────────
  {
    path: '/ki-schulung/', typ: 'leistung', stand: D, prio: 0.85, service: 'KI-Schulung', gebiet: GEBIET, icon: 'schule',
    title: 'KI-Schulung & Workshop fürs Team | Ortenau | Technik-Lanz',
    description: 'KI-Workshop für Ihr Team in Lahr, Offenburg und der Ortenau: sicher mit ChatGPT und Co. arbeiten, praktische Übungen, Regeln für den Betrieb. Vor Ort oder online.',
    h1: 'KI-Schulung: Ihr Team sicher und sinnvoll mit KI arbeiten lassen',
    kurz: 'KI-Schulung', teaser: 'Workshop mit Übungen aus Ihrem Alltag', crumbs: [L, { name: 'KI-Schulung', path: '/ki-schulung/' }],
    weiter: ['/ki-datenschutz/', '/ki-beratung/', '/ki-automatisierung-beispiele/'],
    inhalt: `
<p class="lead">Viele Mitarbeitende nutzen KI-Dienste längst – oft ohne Regeln und ohne zu wissen, was dabei mit den Daten passiert. Ein Workshop schafft eine gemeinsame Grundlage: Was kann KI, was nicht, und wie arbeiten wir damit im Betrieb?</p>

<div class="antwort"><p class="antwort-frage">Was lernt mein Team in einer KI-Schulung?</p>
<p>Das Team lernt, wie KI-Assistenten funktionieren, wie man gute Anfragen stellt, wie sich Ergebnisse prüfen lassen und welche Daten nicht in KI-Dienste gehören. Die Übungen laufen mit echten Aufgaben aus Ihrem Alltag, sodass jeder sofort etwas mitnimmt.</p></div>

{{kontakt:ki}}

<h2>Inhalte</h2>
<ul>
  <li><strong>Grundlagen:</strong> Wie Sprachmodelle arbeiten und warum sie überzeugend klingen, aber trotzdem irren können.</li>
  <li><strong>Praxis:</strong> Texte entwerfen, zusammenfassen, übersetzen, Tabellen und Listen auswerten, Ideen sammeln.</li>
  <li><strong>Gute Anfragen:</strong> Wie man KI klare Aufträge gibt und Ergebnisse nachschärft.</li>
  <li><strong>Prüfen:</strong> Fakten kontrollieren, Quellen verlangen, Ergebnisse nie ungeprüft weitergeben.</li>
  <li><strong>Regeln:</strong> Welche Daten in welche Dienste dürfen. Am Ende steht eine kurze, verständliche Regelung für Ihren Betrieb.</li>
</ul>

<h2>Warum Schulung wichtig ist</h2>
<p>Seit 2. Februar 2025 verlangt die europäische KI-Verordnung (Art. 4), dass Unternehmen dafür sorgen, dass Beschäftigte, die KI-Systeme nutzen, über ausreichende KI-Kompetenz verfügen. Ein Workshop ist ein naheliegender Weg dahin. Eine Rechtsberatung ersetzt er nicht; für verbindliche Auskünfte wenden Sie sich an eine Kanzlei oder Ihre Kammer.</p>

<h2>Format</h2>
<ul>
  <li>Halbtägiger oder ganztägiger Workshop, auf Ihre Gruppe zugeschnitten.</li>
  <li>Vor Ort bei Ihnen in Lahr, Offenburg oder der Ortenau, oder online.</li>
  <li>Kleine Gruppen, viel Üben, wenig Folien.</li>
</ul>
<p>Dauer, Gruppengröße und Preis stimmen wir im Erstgespräch ab. Sie erhalten ein Angebot vorab.</p>
`,
    faq: [
      ['Für wen ist der Workshop gedacht?', 'Für Inhaber, Führungskräfte und Teams ohne Vorkenntnisse. Wer schon Erfahrung hat, bekommt vertiefende Beispiele passend zur Branche.'],
      ['Welche KI-Werkzeuge werden gezeigt?', 'Gängige KI-Assistenten und Dienste, die zu Ihrem Alltag und Datenschutzbedarf passen. Ich nenne vorab, welche Werkzeuge vorgesehen sind.'],
      ['Gibt es Unterlagen für danach?', 'Ja. Sie erhalten eine kurze Zusammenfassung mit den wichtigsten Regeln und Beispielen, damit das Gelernte nicht verpufft.'],
    ],
  },

  // ───────────────────────── Datenschutz-Ratgeber ─────────────────────────
  {
    path: '/ki-datenschutz/', typ: 'artikel', stand: D, prio: 0.8, icon: 'schloss',
    title: 'KI im Unternehmen und Datenschutz: 7 Regeln für den Alltag',
    description: 'Wie nutzen Betriebe KI datenschutzbewusst? Sieben praktische Regeln zu Daten, Dienstleistern, Verträgen und Team-Richtlinien. Kein Ersatz für Rechtsberatung.',
    h1: 'KI und Datenschutz im Betrieb: 7 Regeln für den Alltag',
    kurz: 'KI und Datenschutz', teaser: 'Welche Daten dürfen in KI-Dienste?', crumbs: [L, { name: 'KI und Datenschutz', path: '/ki-datenschutz/' }],
    weiter: ['/ki-schulung/', '/ki-beratung/', '/ki-automatisierung-kosten/'],
    inhalt: `
<p class="lead">KI-Dienste sind praktisch – aber alles, was Sie dort eintippen, verlässt Ihren Rechner. Für Betriebe lohnt es sich, ein paar einfache Regeln festzulegen, bevor aus Neugier ein Datenschutzproblem wird.</p>

<div class="box"><p><strong>Hinweis:</strong> Dieser Ratgeber gibt Orientierung aus der Praxis der IT-Beratung und ist keine Rechtsberatung. Für verbindliche Auskünfte wenden Sie sich an eine Rechtsanwaltskanzlei oder Ihre Datenschutzbeauftragte bzw. Ihren Datenschutzbeauftragten.</p></div>

<h2>1. Wissen, welche Daten im Spiel sind</h2>
<p>Unterscheiden Sie: Allgemeine Texte (Werbeideen, Formulierungshilfen) sind unkritisch. <strong>Personenbezogene Daten</strong> (Namen, Adressen, Kundenakten, Bewerbungen) und <strong>Geschäftsgeheimnisse</strong> (Kalkulationen, Verträge) brauchen besondere Sorgfalt.</p>

<h2>2. Keine Kundendaten in kostenlose Dienste</h2>
<p>Kostenlose Versionen von KI-Diensten dürfen Eingaben häufig zur Verbesserung ihrer Modelle nutzen. Personenbezogene Daten gehören dort nicht hinein. Prüfen Sie die Einstellungen und Nutzungsbedingungen des jeweiligen Angebots.</p>

<h2>3. Vertrag zur Auftragsverarbeitung abschließen</h2>
<p>Verarbeitet ein Dienst personenbezogene Daten in Ihrem Auftrag, ist in der Regel ein Vertrag zur Auftragsverarbeitung nach Art. 28 DSGVO nötig. Seriöse Anbieter stellen ihn bereit. Fehlt er, ist der Dienst für solche Daten ungeeignet.</p>

<h2>4. Auf Standort und Datenverwendung achten</h2>
<p>Fragen Sie, wo Daten verarbeitet werden und ob Eingaben zum Training verwendet werden. Manche Anbieter bieten Verarbeitung in der EU oder die Abschaltung der Trainingsnutzung an. Wo es auf besondere Vertraulichkeit ankommt, ist ein selbst betriebenes Werkzeug auf einem Server in Deutschland eine Option.</p>

<h2>5. Daten sparsam verwenden</h2>
<p>Oft genügt es, Namen und Details wegzulassen oder zu ersetzen („Kunde A“). Was die KI nicht bekommt, kann sie nicht preisgeben.</p>

<h2>6. Ergebnisse prüfen</h2>
<p>KI erfindet gelegentlich Fakten, Zitate und Zahlen. Nichts, was nach außen geht, sollte ungeprüft bleiben, vor allem nicht bei Verträgen, Rechnungen und Auskünften an Kunden.</p>

<h2>7. Regeln aufschreiben und das Team schulen</h2>
<p>Eine Seite genügt: Welche Dienste sind erlaubt, welche Daten sind tabu, wer ist Ansprechpartner? In einer ${link('/ki-schulung/', 'KI-Schulung')} erarbeiten wir das gemeinsam und setzen so auch die Anforderung der KI-Verordnung zur KI-Kompetenz um (Art. 4, seit 2. Februar 2025).</p>

<h2>Kurz zusammengefasst</h2>
<p>Wer Daten kennt, Verträge abschließt, sparsam eingibt und prüft, kann KI im Betrieb verantwortungsvoll nutzen. Bei der Auswahl passender Dienste und der Einrichtung helfe ich Ihnen gern: ${link('/ki-beratung/', 'KI-Beratung')}.</p>
{{kontakt:ki}}
`,
    faq: [
      ['Darf ich Kundendaten in ChatGPT eingeben?', 'Nicht ohne Weiteres. Dafür sind ein geeigneter Dienst, ein Vertrag zur Auftragsverarbeitung und eine passende Datenschutzinformation nötig. Ohne diese Voraussetzungen sollten Sie keine personenbezogenen Daten eingeben.'],
      ['Brauche ich eine KI-Richtlinie im Betrieb?', 'Empfehlenswert ist sie in jedem Fall. Sie schafft Klarheit für das Team und hilft, Fehler zu vermeiden. Eine Seite mit den wichtigsten Regeln reicht für den Anfang.'],
      ['Gibt es eine Pflicht zur Schulung?', 'Die KI-Verordnung verlangt seit 2. Februar 2025 ausreichende KI-Kompetenz bei Beschäftigten, die KI-Systeme nutzen (Art. 4). Wie Sie das umsetzen, bleibt Ihnen überlassen, ein Workshop ist ein üblicher Weg.'],
    ],
  },

  // ───────────────────────── Beispiele ─────────────────────────
  {
    path: '/ki-automatisierung-beispiele/', typ: 'artikel', stand: D, prio: 0.85, icon: 'liste',
    title: 'Was lässt sich automatisieren? 12 Beispiele für kleine Betriebe',
    description: 'Konkrete Beispiele für Automatisierung und KI im Alltag kleiner Betriebe: Anfragen, Angebote, Rechnungen, Termine, Berichte. Mit Hinweis, wann es sich lohnt.',
    h1: 'Was lässt sich mit KI und Automatisierung erledigen? 12 Beispiele',
    kurz: 'Beispiele', teaser: '12 Abläufe aus dem Betriebsalltag', crumbs: [L, { name: 'Beispiele', path: '/ki-automatisierung-beispiele/' }],
    weiter: ['/prozessautomatisierung/', '/ki-automatisierung-kosten/', '/ki-beratung/'],
    inhalt: `
<p class="lead">Automatisierung bleibt abstrakt, bis man konkrete Abläufe vor sich sieht. Diese zwölf Beispiele sind typisch für kleine und mittlere Betriebe. Sie zeigen, was heute machbar ist – nicht, was bei Ihnen garantiert klappt. Das klärt der Prozess-Check.</p>

<h2>Anfragen und Kunden</h2>
<ol>
  <li><strong>Anfrage-Eingang:</strong> Eine Anfrage per Formular oder E-Mail wird automatisch im Kundenverzeichnis angelegt, bestätigt und als Aufgabe an Sie übergeben.</li>
  <li><strong>Standardfragen beantworten:</strong> Ein ${link('/ki-assistent-chatbot/', 'KI-Assistent')} beantwortet Fragen zu Ablauf und Leistungen und nimmt Kontaktdaten auf.</li>
  <li><strong>Terminbestätigung und Erinnerung:</strong> Kunden erhalten automatisch Bestätigung und Erinnerung, weniger Terminausfälle durch Vergessen.</li>
  <li><strong>Bewertungsbitte:</strong> Nach Abschluss eines Auftrags geht nach einigen Tagen eine freundliche Bitte um Bewertung raus – ohne dass Sie daran denken müssen.</li>
</ol>

<h2>Dokumente und Büro</h2>
<ol start="5">
  <li><strong>Eingangsrechnungen erfassen:</strong> Rechnungsdaten werden ausgelesen, geordnet abgelegt und für die Buchhaltung vorbereitet.</li>
  <li><strong>Angebot aus Stichpunkten:</strong> Aus kurzen Notizen entsteht ein fertiger Angebotsentwurf nach Ihrer Vorlage – Sie prüfen und senden.</li>
  <li><strong>E-Mail-Vorsortierung:</strong> Das Postfach wird nach Themen geordnet, Wichtiges und Dringendes oben.</li>
  <li><strong>Protokolle zusammenfassen:</strong> Besprechungsnotizen werden zu Aufgabenlisten mit Zuständigkeiten.</li>
</ol>

<h2>Organisation und Überblick</h2>
<ol start="9">
  <li><strong>Fristen und Wartungen:</strong> Prüftermine, Vertragsenden und Wartungen melden sich selbst, bevor sie fällig sind.</li>
  <li><strong>Wochenbericht:</strong> Aus Ihren Daten entsteht jeden Montag eine kurze Übersicht (Aufträge, offene Posten, Auslastung).</li>
  <li><strong>Mitarbeiter-Onboarding:</strong> Neue Kolleginnen und Kollegen erhalten Zugänge, Checklisten und Unterlagen automatisch gebündelt.</li>
  <li><strong>Datenpflege:</strong> Doppelte Einträge finden, Schreibweisen vereinheitlichen, Listen aktuell halten.</li>
</ol>

<h2>Woran Sie erkennen, ob sich ein Ablauf eignet</h2>
<ul>
  <li>Er wiederholt sich oft und läuft ähnlich ab.</li>
  <li>Er besteht aus Abtippen, Weiterleiten, Suchen oder Erinnern.</li>
  <li>Ein Fehler wäre ärgerlich, aber nicht gefährlich – oder es gibt eine Kontrolle durch Sie.</li>
</ul>
<p>Was das kostet und wie Sie den Nutzen rechnen, steht auf der Seite ${link('/ki-automatisierung-kosten/', 'KI-Automatisierung: Kosten')}. Ihre Aufgabe ist nicht dabei? Fragen Sie nach: ${link('/kontakt/', 'Kontakt')}.</p>
{{kontakt:ki}}
`,
    faq: [
      ['Welches Beispiel eignet sich für den Einstieg?', 'Meist die Eingangsbestätigung für Anfragen oder die Erfassung von Eingangsrechnungen. Beide sind überschaubar, laufen häufig und zeigen schnell den Nutzen.'],
      ['Kann ich mehrere Beispiele kombinieren?', 'Ja. Üblich ist, mit einem Ablauf zu beginnen und nach erfolgreichem Pilot weitere hinzuzunehmen, oft auf denselben Daten aufbauend.'],
    ],
  },

  // ───────────────────────── Kosten ─────────────────────────
  {
    path: '/ki-automatisierung-kosten/', typ: 'artikel', stand: D, prio: 0.8, icon: 'euro',
    title: 'KI-Automatisierung Kosten: Was bestimmt den Preis?',
    description: 'Was kostet KI-Automatisierung für kleine Betriebe? Kostenfaktoren, laufende Gebühren, Wirtschaftlichkeit rechnen und Fördermöglichkeiten erfragen.',
    h1: 'Was kostet KI-Automatisierung? Kostenfaktoren und Wirtschaftlichkeit',
    kurz: 'Kosten', teaser: 'Kostenfaktoren und Rechenbeispiel', crumbs: [L, { name: 'Kosten', path: '/ki-automatisierung-kosten/' }],
    weiter: ['/ki-automatisierung-beispiele/', '/ki-beratung/', '/prozessautomatisierung/'],
    inhalt: `
<p class="lead">Eine pauschale Preisliste gibt es für Automatisierung nicht: Ein Workflow, der E-Mails sortiert, ist etwas anderes als ein Assistent mit eigener Wissensbasis. Wovon der Preis abhängt und wie Sie vorab rechnen, ob es sich lohnt, lesen Sie hier.</p>

<div class="antwort"><p class="antwort-frage">Was kostet eine KI-Automatisierung?</p>
<p>Die Kosten setzen sich zusammen aus dem einmaligen Aufwand für Analyse und Einrichtung sowie laufenden Kosten für Werkzeuge, KI-Nutzung und Pflege. Konkrete Beträge nenne ich nach dem kostenlosen Erstgespräch als Festpreis oder Aufwandsschätzung, nicht pauschal im Voraus.</p></div>

<h2>Einmalige Kosten</h2>
<ul>
  <li><strong>Analyse:</strong> Abläufe verstehen und bewerten (siehe ${link('/ki-beratung/', 'KI-Beratung')}).</li>
  <li><strong>Einrichtung:</strong> Workflow bauen, Programme verbinden, testen. Je mehr Systeme und Sonderfälle, desto mehr Aufwand.</li>
  <li><strong>Einweisung:</strong> Ihr Team lernt, was der Ablauf tut und wie man damit arbeitet.</li>
</ul>

<h2>Laufende Kosten</h2>
<ul>
  <li><strong>Werkzeuge:</strong> Lizenzen für Automatisierungswerkzeuge oder Betrieb auf einem eigenen Server.</li>
  <li><strong>KI-Nutzung:</strong> Je nach Dienst monatliche Gebühren oder Abrechnung nach Verbrauch.</li>
  <li><strong>Pflege:</strong> Programme ändern ihre Schnittstellen. Wer Abläufe aktuell halten lassen will, plant dafür ein.</li>
</ul>

<h2>Rechnen Sie den Nutzen vorab</h2>
<p>Eine einfache Faustformel: <em>Minuten pro Vorgang × Vorgänge pro Woche × 52 ÷ 60 × Stundenkosten</em> ergibt die jährlichen Kosten der Handarbeit.</p>
<div class="box"><p><strong>Rechenbeispiel mit frei gewählten Zahlen:</strong> 10 Minuten pro Rechnung bei 40 Rechnungen pro Woche sind rund 347 Stunden im Jahr. Auch wenn die Automatisierung nur einen Teil davon abnimmt, bleibt genug Spielraum, um Einrichtung und laufende Kosten zu decken. Bei 3 Rechnungen pro Woche sieht die Rechnung ganz anders aus.</p></div>
<p>Setzen Sie Ihre eigenen Zahlen ein. Im Erstgespräch rechnen wir das gern gemeinsam durch – und wenn es sich nicht lohnt, sage ich es.</p>

<h2>Förderung</h2>
<p>Für Digitalisierungsvorhaben gibt es zeitweise Förderprogramme von Bund und Land. Welche aktuell offen sind und ob Ihr Vorhaben passt, erfahren Sie bei Ihrer Kammer, zum Beispiel der IHK Südlicher Oberrhein oder der Handwerkskammer Freiburg. Förderanträge müssen meist vor Projektbeginn gestellt werden, fragen Sie also vorher nach.</p>
{{kontakt:ki}}
`,
    faq: [
      ['Gibt es Festpreise?', 'Ja, nach dem Erstgespräch und der Klärung des Umfangs ist ein Festpreis für einen klar abgegrenzten Pilot üblich. Bei offenem Umfang rechne ich nach Aufwand ab, mit Schätzung vorab.'],
      ['Entstehen Folgekosten?', 'Ja, in der Regel für Werkzeuge und KI-Nutzung, auf Wunsch auch für Pflege. Diese Posten nenne ich vor dem Start transparent.'],
      ['Lohnt sich das auch für Ein-Personen-Betriebe?', 'Es kann sich lohnen, wenn viel Routine anfällt. Je weniger Wiederholung, desto eher reicht eine Vorlage oder ein einfaches Werkzeug.'],
    ],
  },

  // ───────────────────────── Branchen ─────────────────────────
  {
    path: '/ki-fuer-handwerksbetriebe/', typ: 'leistung', stand: D, prio: 0.8, service: 'KI und Automatisierung für Handwerksbetriebe', gebiet: GEBIET, icon: 'werkzeug',
    title: 'KI für Handwerksbetriebe in der Ortenau | Technik-Lanz',
    description: 'KI und Automatisierung für Handwerksbetriebe in Lahr, Offenburg und der Ortenau: Angebote schneller schreiben, Anfragen sortieren, Termine und Rechnungen organisieren.',
    h1: 'KI für Handwerksbetriebe: weniger Büroarbeit, mehr Zeit für Aufträge',
    kurz: 'KI für Handwerk', teaser: 'Angebote, Anfragen, Termine, Rechnungen', crumbs: [L, { name: 'KI für Handwerksbetriebe', path: '/ki-fuer-handwerksbetriebe/' }],
    weiter: ['/ki-automatisierung-beispiele/', '/dokumente-e-mails-automatisieren/', '/ki-automatisierung-kosten/'],
    inhalt: `
<p class="lead">Nach dem Feierabend noch Angebote tippen, Rechnungen schreiben, Anfragen beantworten: Das kennen viele Handwerksbetriebe. Hier setzt Automatisierung an – nicht bei der Arbeit auf der Baustelle, sondern bei dem, was danach im Büro liegt.</p>

<div class="antwort"><p class="antwort-frage">Wie kann ein Handwerksbetrieb KI sinnvoll nutzen?</p>
<p>Am meisten bringt KI im Büroalltag: Angebotsentwürfe aus Stichpunkten, Vorsortieren und Beantworten von Anfragen, Erinnerungen für Termine und Nachfassen, Ablage von Rechnungen und Lieferscheinen. Der Handwerker prüft und entscheidet – KI nimmt das Tippen ab.</p></div>

{{kontakt:ki}}

<h2>Typische Ansatzpunkte</h2>
<ul>
  <li><strong>Angebote:</strong> Aus Aufmaß-Notizen und Ihrer Preisliste entsteht ein Entwurf im Angebotsstil Ihres Betriebs.</li>
  <li><strong>Anfragen:</strong> Neue Anfragen werden bestätigt, nach Art und Dringlichkeit sortiert und mit den wichtigsten Daten an Sie übergeben.</li>
  <li><strong>Nachfassen:</strong> Angebote ohne Antwort werden nach einigen Tagen freundlich nachgefasst – Sie müssen nur daran denken, es zu erlauben.</li>
  <li><strong>Termine:</strong> Bestätigung und Erinnerung für Kunden, damit sich niemand vergebens auf den Weg macht.</li>
  <li><strong>Belege:</strong> Lieferscheine und Eingangsrechnungen werden ausgelesen und dem Auftrag zugeordnet.</li>
  <li><strong>Bewertungen:</strong> Nach dem Auftrag eine Bitte um Google-Bewertung, die bei der Sichtbarkeit vor Ort hilft.</li>
</ul>

<h2>Was dabei wichtig ist</h2>
<ul>
  <li><strong>Preise und Mengen prüfen Sie:</strong> KI formuliert, rechnet aber nicht unbeaufsichtigt Ihre Kalkulation.</li>
  <li><strong>Passend zu Ihrer Software:</strong> Ob Branchensoftware, Excel oder Handwerker-App: Ich schaue zuerst, welche Schnittstellen vorhanden sind.</li>
  <li><strong>Pragmatisch starten:</strong> Ein Ablauf, der in zwei Wochen läuft, ist mehr wert als ein großer Plan.</li>
</ul>
<p>Beispiele finden Sie unter ${link('/ki-automatisierung-beispiele/', 'KI-Automatisierung: 12 Beispiele')}. Ich bin in ${link('/ki-automatisierung-lahr/', 'Lahr')}, ${link('/ki-automatisierung-offenburg/', 'Offenburg')} und der ${link('/ki-automatisierung-ortenau/', 'Ortenau')} unterwegs.</p>
`,
    faq: [
      ['Versteht KI die Besonderheiten meines Gewerks?', 'Nur, wenn man es ihr beibringt. Deshalb arbeite ich mit Ihren Vorlagen, Preislisten und Formulierungen. Fachliche Entscheidungen bleiben bei Ihnen.'],
      ['Muss ich dafür abends am PC sitzen?', 'Im Gegenteil: Ziel ist, dass Sie weniger tippen. Vieles läuft im Hintergrund, Sie geben per Klick frei.'],
    ],
  },
  {
    path: '/ki-fuer-buero-und-dienstleister/', typ: 'leistung', stand: D, prio: 0.8, service: 'KI und Automatisierung für Büros und Dienstleister', gebiet: GEBIET, icon: 'monitor',
    title: 'KI für Büros, Kanzleien & Dienstleister | Ortenau',
    description: 'KI und Automatisierung für Büros, Kanzleien und Dienstleister in Lahr, Offenburg und der Ortenau: E-Mails, Dokumente, Termine, Berichte – datenschutzbewusst.',
    h1: 'KI für Büros, Kanzleien und Dienstleister: Routine abgeben, Qualität halten',
    kurz: 'KI für Büros & Dienstleister', teaser: 'E-Mails, Dokumente, Termine, Berichte', crumbs: [L, { name: 'KI für Büros & Dienstleister', path: '/ki-fuer-buero-und-dienstleister/' }],
    weiter: ['/dokumente-e-mails-automatisieren/', '/ki-datenschutz/', '/ki-schulung/'],
    inhalt: `
<p class="lead">In Büros und Beratungsunternehmen besteht ein großer Teil der Arbeit aus Texten, Daten und Terminen. Genau das kann KI gut unterstützen – vorausgesetzt, Vertraulichkeit und Qualität stimmen. Darauf liegt hier der Schwerpunkt.</p>

<div class="antwort"><p class="antwort-frage">Wie nutzen Büros und Dienstleister KI sicher?</p>
<p>Indem sie klar festlegen, welche Daten in welche Dienste dürfen, Verträge zur Auftragsverarbeitung abschließen und Ergebnisse prüfen. Dann lassen sich Schreibarbeit, Zusammenfassungen, Terminabläufe und Berichte deutlich beschleunigen.</p></div>

{{kontakt:ki}}

<h2>Ansatzpunkte</h2>
<ul>
  <li><strong>Postfach:</strong> Vorsortieren, Antwortentwürfe, Weiterleitung an Zuständige.</li>
  <li><strong>Dokumente:</strong> Verträge, Protokolle und lange Mails zusammenfassen, Schreiben nach Vorlagen erzeugen.</li>
  <li><strong>Mandanten- und Kundenprozesse:</strong> Onboarding-Checklisten, Unterlagen-Anforderungen und Erinnerungen laufen automatisch.</li>
  <li><strong>Berichte:</strong> Zahlen aus Tabellen oder Programmen wöchentlich zusammenstellen.</li>
  <li><strong>Wissen im Haus:</strong> Ein interner Assistent beantwortet Fragen auf Basis Ihrer Handbücher und Arbeitsanweisungen.</li>
</ul>

<h2>Besondere Sorgfalt bei sensiblen Daten</h2>
<p>Kanzleien, Steuer- und Finanzberatung oder Praxisverwaltungen unterliegen besonderen Verschwiegenheitspflichten. Hier prüfe ich besonders genau, welche Lösung zulässig ist. Teils bleibt nur eine Lösung auf eigenen Servern oder der Verzicht auf KI für bestimmte Daten. Die rechtliche Bewertung im Einzelfall treffen Sie mit Ihrer Kammer oder Rechtsberatung. Grundlagen: ${link('/ki-datenschutz/', 'KI und Datenschutz')}.</p>

<h2>Ihr Einstieg</h2>
<ol>
  <li>${link('/ki-beratung/', 'Prozess-Check')} mit Prioritätenliste.</li>
  <li>${link('/ki-schulung/', 'Team-Workshop')} für gemeinsame Regeln.</li>
  <li>Pilot mit einem Ablauf, zum Beispiel ${link('/dokumente-e-mails-automatisieren/', 'E-Mails und Dokumente')}.</li>
</ol>
`,
    faq: [
      ['Können Berufsgeheimnisträger KI nutzen?', 'Das hängt vom Einzelfall, den Daten und dem Dienst ab. Oft sind Lösungen möglich, bei denen keine Mandantendaten an Dritte gehen. Die rechtliche Bewertung gehört in die Hände Ihrer Kammer oder Rechtsberatung.'],
      ['Wie groß muss mein Büro sein?', 'Es gibt keine Mindestgröße. Entscheidend ist, ob viel Routine anfällt. Auch kleine Büros profitieren, wenn Abläufe sich ständig wiederholen.'],
    ],
  },

  // ───────────────────────── Ortsseiten ─────────────────────────
  {
    path: '/ki-automatisierung-lahr/', typ: 'ort', stand: D, prio: 0.9, service: 'KI und Automatisierung', gebiet: 'Lahr', icon: 'region',
    title: 'KI & Automatisierung Lahr: Beratung für Betriebe | Technik-Lanz',
    description: 'KI-Beratung und Automatisierung für Unternehmen in Lahr und den Stadtteilen: Prozesse prüfen, Routine abgeben, Team schulen. Erstgespräch kostenlos.',
    h1: 'KI und Automatisierung in Lahr',
    kurz: 'Lahr', teaser: 'Mein Sitz: KI-Beratung für Betriebe in Lahr und den Stadtteilen', crumbs: [L, { name: 'Lahr', path: '/ki-automatisierung-lahr/' }],
    weiter: ['/ki-automatisierung-offenburg/', '/ki-automatisierung-ortenau/', '/ki-beratung/'],
    inhalt: `
<p class="lead">Lahr ist Große Kreisstadt im Ortenaukreis, etwa 25 Kilometer südlich von Offenburg – ein Standort mit Handwerk, Mittelstand, Handel und Dienstleistern. Hier sitzt Technik-Lanz. Für Betriebe in Lahr biete ich KI-Beratung und Automatisierung an: Termine bei Ihnen vor Ort oder per Videocall.</p>

<div class="antwort"><p class="antwort-frage">Gibt es KI-Beratung für Unternehmen in Lahr?</p>
<p>Ja. Technik-Lanz sitzt in Lahr (Kaiserstuhlblick 3, 77933 Lahr) und berät Unternehmen in Lahr und den Stadtteilen zu KI und Automatisierung: Prozess-Check, Workflows, E-Mail- und Dokumentenautomatisierung, KI-Assistenten und Team-Workshops. Das erste Gespräch am Telefon ist kostenlos, Rückmeldung werktags innerhalb von 24 Stunden.</p></div>

{{kontakt:ki}}

<h2>Was bietet Technik-Lanz Betrieben in Lahr an?</h2>
<p class="direkt">KI-Beratung, Prozessautomatisierung, halbautomatische Bearbeitung von E-Mails und Dokumenten sowie KI-Schulungen für Ihr Team.</p>
<ul>
  <li>${link('/ki-beratung/', 'KI-Beratung')}: wo lohnt sich KI in Ihrem Betrieb?</li>
  <li>${link('/prozessautomatisierung/', 'Prozessautomatisierung')}: Programme verbinden und Routine abgeben.</li>
  <li>${link('/dokumente-e-mails-automatisieren/', 'E-Mails und Dokumente')} halbautomatisch bearbeiten.</li>
  <li>${link('/ki-schulung/', 'KI-Schulung')} für Ihr Team vor Ort.</li>
</ul>

<h2>Kommt Technik-Lanz für Termine in die Lahrer Stadtteile?</h2>
<p class="direkt">Ja. Technik-Lanz sitzt in Lahr und kommt für Gespräche, Prozess-Checks und Workshops direkt zu Ihnen.</p>
<p>Ob Innenstadt, Dinglingen, Kuhbach, Reichenbach, Sulz oder ein anderer Stadtteil: Sie müssen nirgendwohin fahren. Wer lieber nicht warten möchte, bespricht den Prozess-Check per Videocall und die Einrichtung per Fernzugriff.</p>
<!-- TODO Lokal-Fakten ergänzen, sobald belegt: Branchenschwerpunkte, Wirtschaftsförderung Lahr, Veranstaltungen (Gewerbeverein), Referenzen aus Lahr. Ortsvorwahl 07821. -->

<h2>Wo gibt es in Lahr Unterstützung bei Digitalisierung und Förderung?</h2>
<p class="direkt">Die IHK Südlicher Oberrhein mit Sitz in Lahr und für Handwerksbetriebe die Handwerkskammer Freiburg sind gute Anlaufstellen für Digitalisierungsfragen und Förderprogramme.</p>
<p>Förderanträge müssen meist vor Projektbeginn gestellt werden. Mehr zu Kosten: ${link('/ki-automatisierung-kosten/', 'KI-Automatisierung Kosten')}.</p>
`,
    faq: [
      ['Wo sitzt Technik-Lanz?', 'Technik-Lanz sitzt in Lahr (Kaiserstuhlblick 3, 77933 Lahr). Termine finden bei Ihnen vor Ort oder per Videocall statt.'],
      ['Kommen Sie für Termine nach Lahr?', 'Ja. Gespräche, Prozess-Checks und Workshops sind in Lahr und den Stadtteilen möglich, alternativ per Videocall.'],
      ['Was kostet das Erstgespräch?', 'Nichts. Die telefonische Ersteinschätzung (10–15 Minuten) ist kostenlos und unverbindlich.'],
      ['Arbeiten Sie auch mit Handwerksbetrieben in Lahr?', 'Ja. Besonders gut lassen sich Büro- und Verwaltungsabläufe automatisieren, siehe KI für Handwerksbetriebe.'],
    ],
  },
  {
    path: '/ki-automatisierung-offenburg/', typ: 'ort', stand: D, prio: 0.9, service: 'KI und Automatisierung', gebiet: 'Offenburg', icon: 'region',
    title: 'KI & Automatisierung Offenburg: Beratung & Umsetzung | Technik-Lanz',
    description: 'KI-Beratung und Automatisierung für Betriebe in Offenburg: Workflows, E-Mail- und Dokumentenautomatisierung, KI-Schulung. Vor Ort, Erstgespräch kostenlos.',
    h1: 'KI und Automatisierung in Offenburg',
    kurz: 'Offenburg', teaser: 'Persönlich bei Ihnen vor Ort', crumbs: [L, { name: 'Offenburg', path: '/ki-automatisierung-offenburg/' }],
    weiter: ['/ki-automatisierung-lahr/', '/ki-automatisierung-ortenau/', '/ki-beratung/'],
    inhalt: `
<p class="lead">Technik-Lanz sitzt in Lahr und kommt zu Ihnen nach Offenburg. Die Kreisstadt des Ortenaukreises ist Sitz des Landratsamts, Hochschulstandort und Verkehrsknoten – und Heimat vieler Betriebe, die ihren Büroalltag verschlanken möchten.</p>

<div class="antwort"><p class="antwort-frage">Wer berät in Offenburg zu KI und Automatisierung?</p>
<p>Technik-Lanz von Daniel Lanz (Sitz: Kaiserstuhlblick 3, 77933 Lahr) berät Unternehmen in Offenburg und den Ortschaften zu KI und Automatisierung: Prozess-Check, Workflows, KI-Assistenten, E-Mail- und Dokumentenautomatisierung sowie Team-Workshops. Erstgespräch kostenlos, Rückmeldung werktags innerhalb von 24 Stunden.</p></div>

{{kontakt:ki}}

<h2>Welche Leistungen gibt es für Betriebe in Offenburg?</h2>
<p class="direkt">KI-Beratung, Prozessautomatisierung, KI-Assistenten und Schulungen, vor Ort bei Ihnen oder online.</p>
<ul>
  <li>${link('/ki-beratung/', 'KI-Beratung')} mit Prozess-Check und Prioritätenliste.</li>
  <li>${link('/prozessautomatisierung/', 'Prozessautomatisierung')} für wiederkehrende Abläufe.</li>
  <li>${link('/ki-assistent-chatbot/', 'KI-Assistent')} für Anfragen auf der Website.</li>
  <li>${link('/ki-schulung/', 'KI-Schulung')} im Betrieb oder online.</li>
</ul>

<h2>Kommt Technik-Lanz auch in die Offenburger Ortschaften?</h2>
<p class="direkt">Ja. Technik-Lanz sitzt in Lahr und kommt zu Ihnen nach Offenburg, auch in die Ortschaften.</p>
<p>Ob Innenstadt, Bohlsbach, Elgersweier, Rammersweier, Zell-Weierbach oder Waltersweier: Termine bei Ihnen im Betrieb sind möglich. Für die Einrichtung genügt oft ein Fernzugriff, zum Besprechen und Einweisen komme ich gern vorbei.</p>
<!-- TODO Lokal-Fakten ergänzen, sobald belegt: Branchenschwerpunkte, Offenburger Gewerbeverband, Wirtschaftsförderung, Referenzen aus Offenburg. Ortsvorwahl 0781. -->

<h2>Warum ist die IT-Erfahrung bei Automatisierung wichtig?</h2>
<p class="direkt">Weil Automatisierung ein stabiles Netz, saubere Zugänge und gesicherte Daten voraussetzt.</p>
<p>Als IT-Dienstleister helfe ich in Offenburg bei PC, WLAN und Router (${link('/it-hilfe/', 'IT-Hilfe vor Ort')}). Dadurch kenne ich die technischen Voraussetzungen im Betrieb, die für Automatisierung wichtig sind.</p>
`,
    faq: [
      ['Wo sitzt Technik-Lanz?', 'Technik-Lanz sitzt in Lahr (Kaiserstuhlblick 3, 77933 Lahr) und kommt zu Ihnen nach Offenburg und in die Ortenau.'],
      ['Muss ich nach Lahr kommen?', 'Nein. Ich komme zu Ihnen, oder wir arbeiten per Videocall und Fernzugriff.'],
      ['Gibt es auch Hilfe bei PC und WLAN?', 'Ja, die klassische IT-Hilfe gibt es weiterhin: PC-Hilfe, WLAN und Router in Offenburg und Umgebung.'],
    ],
  },
  {
    path: '/ki-automatisierung-ortenau/', typ: 'ort', stand: D, prio: 0.9, service: 'KI und Automatisierung', gebiet: 'Ortenaukreis', icon: 'region',
    title: 'KI Beratung Ortenau: Automatisierung für Betriebe | Technik-Lanz',
    description: 'KI-Beratung und Automatisierung im Ortenaukreis: Kehl, Achern, Oberkirch, Gengenbach, Ettenheim und mehr. Persönlich oder per Videocall, Erstgespräch kostenlos.',
    h1: 'KI-Beratung und Automatisierung in der Ortenau',
    kurz: 'Ortenau', teaser: 'Einsatzgebiet Ortenaukreis', crumbs: [L, { name: 'Ortenau', path: '/ki-automatisierung-ortenau/' }],
    weiter: ['/ki-automatisierung-lahr/', '/ki-automatisierung-offenburg/', '/ki-automatisierung-kosten/'],
    inhalt: `
<p class="lead">Der Ortenaukreis reicht vom Rhein bis in den Schwarzwald, mit Städten wie Offenburg und Lahr, Kehl, Achern, Oberkirch und Gengenbach, Ettenheim, Haslach und Wolfach. Entsprechend vielfältig sind die Betriebe: Handwerk, Mittelstand, Handel, Tourismus, freie Berufe. Mein Angebot gilt für alle, die Routinearbeit abgeben wollen.</p>

<div class="antwort"><p class="antwort-frage">Bieten Sie KI-Beratung im gesamten Ortenaukreis an?</p>
<p>Ja. Technik-Lanz mit Sitz in Lahr berät Unternehmen im gesamten Ortenaukreis zu KI und Automatisierung. Termine sind vor Ort oder per Videocall möglich. Der Schwerpunkt liegt auf <a href="/ki-automatisierung-lahr/">Lahr</a> und <a href="/ki-automatisierung-offenburg/">Offenburg</a>, von wo aus der übrige Kreis gut erreichbar ist.</p></div>

{{kontakt:ki}}

<h2>Welche Orte gehören zum Einsatzgebiet?</h2>
<p class="direkt">Der gesamte Ortenaukreis, vor allem Lahr, Offenburg, Kehl, Achern, Oberkirch, Gengenbach und Ettenheim.</p>
<p>Unter anderem: Offenburg, Lahr, Kehl, Achern, Oberkirch, Gengenbach, Appenweier, Willstätt, Schutterwald, Neuried, Friesenheim, Ettenheim, Seelbach, Haslach im Kinzigtal und Wolfach. Ihr Ort fehlt? Fragen Sie nach – bei weiteren Wegen vereinbaren wir mehr Video-Termine statt Fahrten.</p>
<!-- TODO Lokal-Fakten ergänzen, sobald belegt: Wirtschaftsstruktur Ortenau, Verbände, Netzwerke, Referenzen. -->

<h2>KI und Software in Ihrem Ort</h2>
<div class="karten">
  <a class="karte" href="/ki-automatisierung-lahr/"><strong>Lahr</strong><span>Sitz von Technik-Lanz</span></a>
  <a class="karte" href="/ki-automatisierung-offenburg/"><strong>Offenburg</strong><span>Kreisstadt und Ortschaften</span></a>
  ${ORTSLISTE.map((o) => `<a class="karte" href="${o.path}"><strong>${o.name}</strong><span>${o.teaser}</span></a>`).join('\n  ')}
</div>

<h2>Was bietet Technik-Lanz Betrieben in der Ortenau an?</h2>
<p class="direkt">KI-Beratung, Prozessautomatisierung, E-Mail- und Dokumentenautomatisierung sowie KI-Schulungen für Ihr Team.</p>
<div class="karten">
  <a class="karte" href="/ki-beratung/"><strong>KI-Beratung</strong><span>Prozess-Check und Prioritätenliste</span></a>
  <a class="karte" href="/prozessautomatisierung/"><strong>Prozessautomatisierung</strong><span>Workflows für wiederkehrende Abläufe</span></a>
  <a class="karte" href="/dokumente-e-mails-automatisieren/"><strong>E-Mails &amp; Dokumente</strong><span>Posteingang, Rechnungen, Angebote</span></a>
  <a class="karte" href="/ki-schulung/"><strong>KI-Schulung</strong><span>Workshop für Ihr Team</span></a>
</div>

<h2>Warum ein regionaler Ansprechpartner?</h2>
<p class="direkt">Weil Sie wissen, wen Sie anrufen können, wenn ein Ablauf hakt, und Missverständnisse seltener werden.</p>
<p>Ein persönlicher Ansprechpartner in der Nähe erspart Missverständnisse. Sie wissen, wen Sie anrufen können, wenn ein Ablauf hakt, und ich kenne die Verhältnisse vor Ort. Gleichzeitig arbeite ich mit modernen Werkzeugen, die ortsunabhängig laufen.</p>
`,
    faq: [
      ['Wie weit fahren Sie für Termine?', 'Im gesamten Ortenaukreis sind Termine möglich. Bei längeren Wegen schlage ich Videocalls für Teile der Zusammenarbeit vor, damit Sie Zeit und Fahrtkosten sparen.'],
      ['Betreuen Sie auch Betriebe außerhalb der Ortenau?', 'Ja, vieles läuft per Videocall und Fernzugriff. Der Schwerpunkt liegt aber auf Lahr, Offenburg und der Ortenau.'],
    ],
  },

  // ───────────────────────── FAQ ─────────────────────────
  {
    path: '/faq/', typ: 'info', stand: D, prio: 0.8, icon: 'frage',
    title: 'FAQ: Häufige Fragen zu KI & Automatisierung | Technik-Lanz',
    description: 'Antworten auf häufige Fragen zu KI-Beratung, Automatisierung, Kosten, Datenschutz und Ablauf bei Technik-Lanz in Offenburg, Lahr und der Ortenau.',
    h1: 'Häufige Fragen zu KI und Automatisierung',
    kurz: 'FAQ', teaser: 'Kosten, Ablauf, Datenschutz', crumbs: [{ name: 'FAQ', path: '/faq/' }],
    weiter: ['/ki-automatisierung/', '/ki-automatisierung-kosten/', '/ki-datenschutz/'],
    inhalt: `
<p class="lead">Die wichtigsten Fragen vor einem ersten Gespräch – kurz und ehrlich beantwortet. Fehlt etwas? Rufen Sie an, die Ersteinschätzung ist kostenlos.</p>
{{kontakt:ki}}
`,
    faq: [
      ['Was ist KI-Automatisierung?', 'KI-Automatisierung bedeutet, dass wiederkehrende Aufgaben mithilfe von Software und KI selbstständig ablaufen, zum Beispiel E-Mails sortieren, Rechnungen auslesen oder Anfragen beantworten. Ein Mensch prüft Ergebnisse, wo es nötig ist.'],
      ['Für wen ist das Angebot gedacht?', 'Für kleine und mittlere Unternehmen, Handwerksbetriebe, Büros, Kanzleien und Selbstständige in Lahr, Offenburg und der Ortenau, die keine eigene IT-Abteilung haben.'],
      ['Wo sind Sie tätig?', 'Mein Sitz ist Lahr. Termine vor Ort sind in Offenburg, Lahr und im gesamten Ortenaukreis möglich. Vieles läuft zusätzlich per Videocall und Fernzugriff.'],
      ['Was kostet das Erstgespräch?', 'Nichts. Die telefonische Ersteinschätzung dauert 10 bis 15 Minuten und ist kostenlos und unverbindlich. Werktags melde ich mich innerhalb von 24 Stunden.'],
      ['Was kostet eine Automatisierung?', 'Das hängt vom Umfang ab. Nach dem Erstgespräch erhalten Sie ein transparentes Angebot vorab, nach Aufwand oder als Festpreis. Die Kostenfaktoren stehen auf der Seite KI-Automatisierung Kosten.'],
      ['Wie läuft ein Projekt ab?', 'Erstgespräch, Prozess-Check, kleiner Pilot, Einweisung, Pflege. Sie entscheiden nach jedem Schritt, ob es weitergeht.'],
      ['Muss ich meine Software wechseln?', 'In der Regel nicht. Ich verbinde Ihre vorhandenen Programme, soweit sie Schnittstellen oder Importe bieten.'],
      ['Wie sicher sind meine Daten?', 'Ich achte darauf, dass personenbezogene Daten nur in geeignete Dienste mit Vertrag zur Auftragsverarbeitung gelangen, und bevorzuge bei sensiblen Daten Lösungen in der EU oder auf eigenen Servern. Eine Rechtsberatung ersetzt das nicht.'],
      ['Kann KI Fehler machen?', 'Ja. Deshalb prüft ein Mensch kritische Ergebnisse, und unsichere Fälle werden markiert. Ich verspreche keine Fehlerfreiheit, sondern nachvollziehbare, kontrollierbare Abläufe.'],
      ['Brauche ich Vorkenntnisse?', 'Nein. Ich erkläre alles verständlich und weise Ihr Team ein.'],
      ['Machen Sie auch Schulungen?', 'Ja, KI-Workshops für Teams, vor Ort oder online, mit Übungen aus Ihrem Alltag.'],
      ['Gibt es auch noch die IT-Hilfe und die Tarifvergleiche?', 'Ja. PC-Hilfe, WLAN und Router in Offenburg und Umgebung gibt es weiterhin, ebenso Ratgeber und Vergleiche für Internet und Handytarife.'],
      ['Wer steckt hinter Technik-Lanz?', 'Daniel Lanz, IT-Dienstleister aus Lahr. Ich bin Ihr persönlicher Ansprechpartner, kein Callcenter.'],
    ],
  },

  // ───────────────────────── Über mich ─────────────────────────
  {
    path: '/ueber-uns/', typ: 'info', stand: D, prio: 0.6, icon: 'person',
    title: 'Über Technik-Lanz: Daniel Lanz, IT & KI aus Lahr',
    description: 'Technik-Lanz ist der Ein-Mann-Betrieb von Daniel Lanz in Lahr: IT-Hilfe, KI-Beratung und Automatisierung für Lahr, Offenburg und die Ortenau.',
    h1: 'Über Technik-Lanz',
    kurz: 'Über mich', teaser: 'Daniel Lanz, Lahr', crumbs: [{ name: 'Über mich', path: '/ueber-uns/' }],
    weiter: ['/ki-automatisierung/', '/it-hilfe/', '/kontakt/'],
    inhalt: `
<p class="lead">Technik-Lanz ist kein Konzern, sondern ein persönlicher Ansprechpartner: Ich, Daniel Lanz, helfe Betrieben und Privatpersonen in Offenburg, Lahr und der Ortenau, dass Technik funktioniert – und Zeit spart.</p>

<h2>Fakten</h2>
<ul>
  <li><strong>Inhaber:</strong> Daniel Lanz</li>
  <li><strong>Sitz:</strong> Kaiserstuhlblick 3, 77933 Lahr</li>
  <li><strong>Schwerpunkt:</strong> KI-Beratung und Automatisierung für kleine und mittlere Unternehmen</li>
  <li><strong>Weitere Angebote:</strong> ${link('/it-hilfe/', 'IT-Hilfe')} (PC, WLAN, Router), ${link('/internet-handy/', 'Vergleiche und Ratgeber für Internet und Handy')}</li>
  <li><strong>Einsatzgebiet:</strong> Offenburg, Lahr und Ortenaukreis, vor Ort oder online</li>
  <li><strong>Erreichbarkeit:</strong> Rückmeldung werktags (Mo–Fr) innerhalb von 24 Stunden</li>
</ul>

<h2>Wie ich arbeite</h2>
<ul>
  <li><strong>Erst verstehen, dann bauen:</strong> Ich sehe mir an, wie Ihr Betrieb arbeitet, bevor ich ein Werkzeug vorschlage.</li>
  <li><strong>Ehrlich bleiben:</strong> Wenn KI nichts bringt, sage ich das. Ich verspreche keine Wunder und keine Zahlen, die ich nicht belegen kann.</li>
  <li><strong>Verständlich erklären:</strong> Sie sollen nach dem Projekt wissen, was Ihre Abläufe tun.</li>
  <li><strong>Transparent abrechnen:</strong> Angebot vorab, nach Aufwand oder als Festpreis.</li>
</ul>

<h2>Und die Vergleiche für Internet und Handy?</h2>
<p>Auf dieser Seite finden Sie außerdem Ratgeber zu Glasfaser, DSL und Mobilfunk. Sie finanzieren sich über das Partnerprogramm von CHECK24 (siehe ${link('/werbehinweis/', 'Werbehinweis')}). Die Texte schreibe ich selbst. Die Ratgeber bleiben bestehen: ${link('/internet-handy/', 'Internet &amp; Handy vergleichen')}.</p>
<!-- TODO Persönlicher Werdegang, Zertifikate und Referenzen ergänzen, sobald vom Inhaber freigegeben (nichts erfinden). Porträtfoto einbinden. -->
{{kontakt:ki}}
`,
  },

  // ───────────────────────── Kontakt ─────────────────────────
  {
    path: '/kontakt/', typ: 'info', stand: D, prio: 0.7, icon: 'mail',
    title: 'Kontakt: KI-Erstgespräch in Offenburg, Lahr & Ortenau',
    description: 'Kontakt zu Technik-Lanz: kostenlose telefonische Ersteinschätzung zu KI und Automatisierung. Telefon 0174 263 8614, Rückmeldung werktags innerhalb 24 Stunden.',
    h1: 'Kontakt: kostenlose Ersteinschätzung',
    kurz: 'Kontakt', teaser: 'Telefon, E-Mail, Rückmeldung in 24 h', crumbs: [{ name: 'Kontakt', path: '/kontakt/' }],
    weiter: ['/ki-automatisierung/', '/faq/', '/ki-automatisierung-beispiele/'],
    inhalt: `
<p class="lead">Rufen Sie an oder schreiben Sie mir kurz, worum es geht. Die erste Einschätzung ist kostenlos und unverbindlich, und werktags melde ich mich innerhalb von 24 Stunden.</p>
{{anfrage}}

<h2>Kontaktdaten</h2>
<p><strong>Technik-Lanz</strong> · Daniel Lanz<br>Kaiserstuhlblick 3, 77933 Lahr<br>Telefon: <a href="tel:+491742638614">0174 263 8614</a><br>E-Mail: <a href="mailto:info@technik-lanz.de">info@technik-lanz.de</a></p>

<h2>Was hilft im ersten Gespräch?</h2>
<ul>
  <li>Welche Aufgabe kostet Sie aktuell am meisten Zeit?</li>
  <li>Wie oft kommt sie vor (täglich, wöchentlich)?</li>
  <li>Welche Programme nutzen Sie dafür (E-Mail, Excel, Buchhaltung, Branchensoftware)?</li>
</ul>
<p>Sie müssen nichts vorbereiten. Notieren Sie einfach, was Sie nervt – daraus ergibt sich fast immer der erste Ansatz.</p>

<h2>Einsatzgebiet</h2>
<p>Termine vor Ort in ${link('/ki-automatisierung-offenburg/', 'Offenburg')}, ${link('/ki-automatisierung-lahr/', 'Lahr')} und der ${link('/ki-automatisierung-ortenau/', 'Ortenau')}, außerdem per Videocall.</p>
`,
  },

  // ───────────────────────── Internet & Handy (CHECK24-Bereich) ─────────────────────────
  {
    path: '/internet-handy/', typ: 'hub', stand: D, prio: 0.85, icon: 'dsl',
    title: 'Internet & Handytarife vergleichen: Ratgeber für die Ortenau',
    description: 'Glasfaser, DSL und Handytarife vergleichen: verständliche Ratgeber, Ortsinfos zum Breitbandausbau in der Ortenau und Tarifvergleich über CHECK24.',
    h1: 'Internet und Handytarife vergleichen',
    kurz: 'Internet & Handy', teaser: 'Ratgeber und Tarifvergleich', crumbs: [{ name: 'Internet & Handy', path: '/internet-handy/' }],
    weiter: ['/ratgeber/glasfaser/', '/ratgeber/mobilfunk/', '/ratgeber/ortenau/'],
    inhalt: `
<p class="lead">Neben KI und Automatisierung finden Sie auf dieser Seite Ratgeber zu Internet und Mobilfunk. Wer einen neuen Anschluss oder Handytarif sucht, findet hier verständliche Erklärungen und den Vergleich für die eigene Adresse.</p>

<div class="antwort"><p class="antwort-frage">Wo vergleiche ich Internet- und Handytarife für die Ortenau?</p>
<p>Auf technik-lanz.de finden Sie Ratgeber zu Glasfaser, DSL und Mobilfunk sowie Ortsseiten zum Breitbandausbau in Offenburg, Lahr, Kehl und Oberkirch. Der Tarifvergleich läuft über CHECK24 – nach Eingabe Ihrer Adresse sehen Sie, welche Tarife verfügbar sind.</p></div>

<h2>Themen</h2>
<div class="karten">
  <a class="karte" href="/ratgeber/glasfaser/"><strong>Glasfaser</strong><span>Echte Glasfaser erkennen, Hausanschluss, Kosten</span></a>
  <a class="karte" href="/ratgeber/dsl/"><strong>DSL &amp; Kabel</strong><span>Mehr Tempo oder weniger zahlen, Anbieterwechsel</span></a>
  <a class="karte" href="/ratgeber/mobilfunk/"><strong>Handytarif</strong><span>SIM-only, Netz und Datenvolumen</span></a>
  <a class="karte" href="/ratgeber/internetgeschwindigkeit-messen/"><strong>Speedtest</strong><span>Richtig messen und Rechte nutzen</span></a>
  <a class="karte" href="/ratgeber/ortenau/"><strong>Region Ortenau</strong><span>Glasfaserausbau in Offenburg, Lahr, Kehl und Oberkirch</span></a>
  <a class="karte" href="/it-hilfe/"><strong>IT-Hilfe</strong><span>WLAN und Router nach dem Wechsel einrichten</span></a>
</div>

<h2>Sofort vergleichen</h2>
<p>Welche Tarife es an Ihrer Adresse gibt, zeigt der Vergleich. Auf den Ratgeberseiten finden Sie dazu die Rechner:</p>
{{stoerer:dsl|Welche Internettarife gibt es an Ihrer Adresse? Der Vergleich zeigt alle verfügbaren Angebote.}}
{{stoerer:mobilfunk|Handytarif gesucht? Vergleichen Sie SIM-only-Tarife und Netze.}}

<h2>Wie sich das finanziert</h2>
<p>Auf diesen Seiten binde ich Vergleichsrechner und Links von CHECK24 ein. Wenn darüber ein Vertrag zustande kommt, erhalte ich eine Provision, für Sie ändert sich am Preis nichts. Mehr im ${link('/werbehinweis/', 'Werbehinweis')}. Die Rechner laden erst nach Ihrer Einwilligung.</p>
`,
    faq: [
      ['Kostet der Vergleich etwas?', 'Nein. Der Vergleich ist kostenlos und unverbindlich. Erst wenn Sie einen Tarif abschließen, entsteht ein Vertrag mit dem Anbieter.'],
      ['Helfen Sie nach dem Wechsel bei Router und WLAN?', 'Ja, mit der IT-Hilfe in Offenburg und Umgebung. Die erste Einschätzung am Telefon ist kostenlos.'],
    ],
  },
]
