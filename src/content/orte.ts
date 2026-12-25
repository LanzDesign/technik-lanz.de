// Ortsseiten rund um Lahr: Nordgrenze Achern, Südgrenze Ettenheim, Rhein bis Kinzigtal.
// Regeln wie in ki.ts: keine erfundenen Referenzen, Kunden oder Zahlen. Ortsfakten aus der deutschsprachigen
// Wikipedia (abgerufen am 25.12.2026). Jede Seite hat eigenen Text – nicht kopieren und nur den Ortsnamen tauschen.
import type { Crumb, Seite } from './basis'

const STAND_ORTE = '2026-12-25'
const L: Crumb = { name: 'KI & Automatisierung', path: '/ki-automatisierung/' }
const O: Crumb = { name: 'Ortenau', path: '/ki-automatisierung-ortenau/' }

type Ort = {
  slug: string
  name: string
  teaser: string
  description: string
  lead: string
  frage: string
  antwort: string
  h2: string
  text: string
  faq: [string, string][]
  nachbarn: string[]
}

const ORTSDATEN: Ort[] = [
  {
    slug: 'friesenheim', name: 'Friesenheim', teaser: 'Mit Schuttern, Oberschopfheim, Oberweier, Heiligenzell',
    description: 'KI-Automatisierung und Software für Betriebe in Friesenheim, Schuttern, Oberschopfheim, Oberweier und Heiligenzell. Erstgespräch kostenlos.',
    lead: 'Friesenheim liegt direkt nördlich von Lahr und reicht von der Rheinebene bis in den Schwarzwald. Betriebe aus den fünf Ortsteilen erreichen mich auf kurzem Weg – für Software und Automatisierung, die zu einem kleinen Büro passt.',
    frage: 'Wer hilft Betrieben in Friesenheim bei der Automatisierung?',
    antwort: 'Technik-Lanz aus dem benachbarten Lahr: Prozess-Check, Workflows, eigene Webanwendungen und KI für E-Mails und Dokumente. Termine bei Ihnen im Betrieb oder per Videocall.',
    h2: 'Büroarbeit zwischen Werkstatt und Feierabend',
    text: `<p>In vielen kleinen Betrieben entsteht das Angebot erst am Abend, weil tagsüber gearbeitet wird. Genau dort setze ich an: Anfragen werden vorsortiert, Angebote aus Vorlagen vorbereitet und Belege automatisch abgelegt – Sie prüfen nur noch.</p>
<p>Ob Ihr Betrieb in Friesenheim selbst, in Schuttern, Oberschopfheim, Oberweier oder Heiligenzell sitzt: Zum ersten Durchsehen der Abläufe komme ich vorbei.</p>`,
    faq: [['Kommen Sie auch nach Oberschopfheim oder Schuttern?', 'Ja, Termine sind in allen Friesenheimer Ortsteilen möglich.'], ['Lohnt sich das für einen Betrieb mit wenigen Leuten?', 'Oft gerade dann, weil Büroarbeit sonst an einer Person hängt. Ob es sich rechnet, klären wir vorab ehrlich.']],
    nachbarn: ['lahr', 'hohberg', 'neuried'],
  },
  {
    slug: 'ettenheim', name: 'Ettenheim', teaser: 'Barockstadt mit Altdorf, Münchweier, Wallburg',
    description: 'Softwareentwicklung und KI-Automatisierung für Unternehmen in Ettenheim, Altdorf, Münchweier, Wallburg und Ettenheimmünster.',
    lead: 'Die Barockstadt Ettenheim liegt am Übergang von der Rheinebene in den Schwarzwald, mit dem Europa-Park wenige Kilometer westlich. Für Betriebe hier entwickle ich Software und automatisiere Abläufe – Sitz ist das nahe Lahr.',
    frage: 'Gibt es Softwareentwicklung und KI-Beratung für Ettenheim?',
    antwort: 'Ja. Technik-Lanz berät Unternehmen in Ettenheim und den Ortsteilen Altdorf, Münchweier, Wallburg und Ettenheimmünster, vor Ort oder online. Die erste Einschätzung am Telefon ist kostenlos.',
    h2: 'Gäste, Buchungen und wiederkehrende Fragen',
    text: `<p>Wer in der Nähe eines großen Freizeitparks vermietet oder bewirtet, beantwortet dieselben Fragen zu Verfügbarkeit, Anreise und Zeiten immer wieder. Ein <a href="/ki-assistent-chatbot/">KI-Assistent</a> kann Antworten vorbereiten, ein Workflow Anfragen in einen Kalender übertragen.</p>
<p>Für Handwerk und Büros in Ettenheim geht es eher um Angebote, Rechnungen und Ablage – auch das lässt sich schrittweise entlasten.</p>`,
    faq: [['Ich vermiete nur wenige Zimmer. Passt das?', 'Ja, wenn Anfragen regelmäßig Zeit kosten. Oft genügen Vorlagen und eine einfache Automatik statt eines großen Systems.'], ['Kommen Sie nach Ettenheimmünster?', 'Ja. Vor-Ort-Termine sind möglich, die weitere Betreuung oft per Fernzugriff.']],
    nachbarn: ['mahlberg', 'kippenheim', 'lahr'],
  },
  {
    slug: 'kippenheim', name: 'Kippenheim', teaser: 'Mit Schmieheim, direkt südlich von Lahr',
    description: 'Software und Automatisierung für Betriebe in Kippenheim und Schmieheim: Schnittstellen, Dokumente, KI. Aus der Nachbarstadt Lahr.',
    lead: 'Kippenheim mit Schmieheim liegt rund sieben Kilometer südlich von Lahr in den Vorbergen. Der Ort hat ein Gewerbegebiet mit kleinen und mittleren Betrieben – also genau die Größe, für die ich arbeite.',
    frage: 'Wie verbindet man im Betrieb Programme, die nicht miteinander sprechen?',
    antwort: 'Über Schnittstellen oder Importe. Technik-Lanz aus Lahr prüft bei Betrieben in Kippenheim und Schmieheim, welche Programme sich verbinden lassen, und baut die Brücke – damit niemand mehr Daten abtippt.',
    h2: 'Doppelte Eingaben loswerden',
    text: `<p>Ein Auftrag steht in der E-Mail, dann in der Excel-Liste, dann noch einmal in der Buchhaltung. Solche Ketten sind ein guter Einstieg: Sie sind klar umrissen und der Nutzen ist sofort sichtbar. Mehr dazu unter <a href="/schnittstellen-api-integration/">Schnittstellen und API-Integration</a>.</p>
<p>Passt keine fertige Lösung, entwickle ich eine kleine <a href="/softwareentwicklung/">Webanwendung</a> für genau diesen Ablauf.</p>`,
    faq: [['Muss ich dafür meine Software wechseln?', 'Meist nicht. Entscheidend ist, ob Ihre Programme Daten ausgeben oder annehmen können.'], ['Sind Sie auch für Schmieheim da?', 'Ja, Schmieheim gehört selbstverständlich dazu.']],
    nachbarn: ['mahlberg', 'ettenheim', 'lahr'],
  },
  {
    slug: 'mahlberg', name: 'Mahlberg', teaser: 'Mit Orschweier, an A 5 und Rheintalbahn',
    description: 'KI-Automatisierung für Unternehmen in Mahlberg und Orschweier: Lieferscheine, Rechnungen, E-Mails, eigene Software. Erstgespräch kostenlos.',
    lead: 'Mahlberg mit Orschweier liegt an der Autobahnausfahrt Ettenheim/Mahlberg und an der Rheintalbahn, mit dem gemeinsam mit Ettenheim betriebenen Industriegebiet DYNA5. Wo viel Ware und Papier durchläuft, lohnt ein Blick auf die Abläufe.',
    frage: 'Können Lieferscheine und Rechnungen automatisch ausgelesen werden?',
    antwort: 'In vielen Fällen ja: Die Software liest Nummern, Beträge und Termine aus und legt das Dokument ab, unsichere Fälle prüft ein Mensch. Technik-Lanz richtet das für Betriebe in Mahlberg und Orschweier ein.',
    h2: 'Dokumentenfluss im Gewerbe',
    text: `<p>Ich beginne mit einer Dokumentart, etwa eingehenden Lieferscheinen, und teste mit Ihren echten Vorlagen. Erst wenn die Trefferquote für Sie passt, kommt die nächste dazu. Details: <a href="/dokumente-e-mails-automatisieren/">E-Mails und Dokumente automatisieren</a>.</p>`,
    faq: [['Funktioniert das auch mit eingescannten Belegen?', 'Häufig ja, sofern der Scan lesbar ist. Das probieren wir vorab an Beispielen aus.'], ['Wo bleiben die Daten?', 'Das legen wir vor dem Start fest; bei sensiblen Unterlagen bevorzuge ich Lösungen in der EU oder auf eigenen Servern.']],
    nachbarn: ['ettenheim', 'kippenheim', 'schwanau'],
  },
  {
    slug: 'schwanau', name: 'Schwanau', teaser: 'Ottenheim, Allmannsweier, Nonnenweier, Wittenweier',
    description: 'Software und KI für Betriebe in Schwanau: Ottenheim, Allmannsweier, Nonnenweier und Wittenweier. Regionaler Ansprechpartner aus Lahr.',
    lead: 'Schwanau liegt direkt am Rhein, gegenüber von Frankreich, und besteht aus Ottenheim, Allmannsweier, Nonnenweier und Wittenweier. In Allmannsweier sitzt mit dem Tunnelbohrmaschinenbau ein großer Industriestandort – rundherum arbeiten Handwerk und Dienstleister.',
    frage: 'Hilft KI beim Schriftverkehr mit französischen Kunden?',
    antwort: 'Ja. KI kann Anfragen auf Französisch übersetzen und Antworten entwerfen, die Sie prüfen und absenden. Technik-Lanz richtet das für Betriebe in Schwanau ein, mit klaren Regeln für vertrauliche Daten.',
    h2: 'Zweisprachig arbeiten ohne Umwege',
    text: `<p>So nah an der Grenze kommt eine Anfrage schnell auf Französisch. Vorlagen in beiden Sprachen und ein KI-gestützter Entwurf sparen das Kopieren in Übersetzungsportale. Bei Verträgen und Rechtstexten bleibt eine fachkundige Prüfung nötig.</p>
<p>Wie Ihr Team KI sicher nutzt, zeigt die <a href="/ki-schulung/">KI-Schulung</a>.</p>`,
    faq: [['Sind Übersetzungen durch KI fehlerfrei?', 'Nein. Für den Alltag sind sie oft gut, wichtige Texte sollte aber jemand prüfen.'], ['Kommen Sie in alle vier Ortsteile?', 'Ja, nach Ottenheim, Allmannsweier, Nonnenweier und Wittenweier.']],
    nachbarn: ['neuried', 'mahlberg', 'lahr'],
  },
  {
    slug: 'seelbach', name: 'Seelbach', teaser: 'Schuttertal unterhalb der Hohengeroldseck',
    description: 'IT, Software und KI-Automatisierung für Betriebe und Gastgeber in Seelbach, Schönberg und Wittelbach. Erstgespräch kostenlos.',
    lead: 'Seelbach liegt südöstlich von Lahr im Tal der Schutter, unterhalb der Burg Hohengeroldseck, und ist staatlich anerkannter Luftkurort. Mit Schönberg und Wittelbach gehört der Ort zu meiner direkten Nachbarschaft.',
    frage: 'Was bringt Automatisierung einem Gastgeber oder Verein in Seelbach?',
    antwort: 'Weniger Routine: Anfragen, Anmeldungen und Bestätigungen laufen nach festen Regeln, Sie greifen nur bei Sonderfällen ein. Technik-Lanz aus Lahr plant das passend zur Größe Ihres Betriebs oder Vereins.',
    h2: 'Anmeldungen und Termine im Griff',
    text: `<p>Ein Luftkurort mit Markt und Freilichtspielen lebt von Gästen und Veranstaltungen. Ein Formular auf der eigenen Website, das Daten sauber in eine Liste schreibt und eine Bestätigung verschickt, ist schnell umgesetzt – ohne teure Plattform. Siehe <a href="/webentwicklung/">Webentwicklung</a>.</p>`,
    faq: [['Arbeiten Sie auch für Vereine?', 'Ja, auch Vereine können anfragen. Umfang und Kosten klären wir vorab.'], ['Kommen Sie nach Wittelbach und Schönberg?', 'Ja, beides ist von Lahr aus gut erreichbar.']],
    nachbarn: ['lahr', 'friesenheim', 'kippenheim'],
  },
  {
    slug: 'neuried', name: 'Neuried', teaser: 'Altenheim, Ichenheim, Dundenheim, Müllen, Schutterzell',
    description: 'Software und Automatisierung für Betriebe in Neuried: Altenheim, Ichenheim, Dundenheim, Müllen und Schutterzell.',
    lead: 'Neuried zieht sich am Rhein zwischen Kehl und Lahr entlang: Altenheim, Dundenheim, Ichenheim, Müllen und Schutterzell. Landwirtschaft – vor allem Tabakanbau – prägt die Gemeinde neben Handwerk und Gewerbe.',
    frage: 'Gibt es Software für Arbeitszeiten und Aufträge im Hofbetrieb?',
    antwort: 'Ja, als fertiges Produkt oder als kleine eigene Anwendung fürs Handy: Stunden, Flächen und Aufträge werden vor Ort erfasst und im Büro ausgewertet. Technik-Lanz berät Betriebe in Neuried dazu ehrlich.',
    h2: 'Erfassen, wo gearbeitet wird',
    text: `<p>Zettel vom Feld oder von der Baustelle abends abzutippen kostet Zeit und erzeugt Fehler. Eine schlanke Erfassung auf dem Smartphone löst das oft. Ob Standardprodukt oder Eigenentwicklung sinnvoller ist, erklärt der Artikel <a href="/individuelle-software-oder-standardsoftware/">Individuelle Software oder Standardsoftware?</a></p>`,
    faq: [['Braucht man dafür überall Netz?', 'Nicht zwingend; eine Anwendung kann so gebaut werden, dass sie Eingaben später überträgt. Das gehört in die Planung.'], ['In welche Ortsteile kommen Sie?', 'In alle fünf, von Altenheim bis Schutterzell.']],
    nachbarn: ['schwanau', 'schutterwald', 'kehl'],
  },
  {
    slug: 'hohberg', name: 'Hohberg', teaser: 'Hofweier, Niederschopfheim, Diersburg',
    description: 'KI-Automatisierung und IT für Betriebe in Hohberg: Hofweier, Niederschopfheim und Diersburg. Erstgespräch kostenlos.',
    lead: 'Hohberg liegt rund acht Kilometer südlich von Offenburg am Rand der Rheinebene, mit Hofweier, Niederschopfheim und Diersburg. Zwischen Lahr und Offenburg gelegen, ist es für mich ein kurzer Weg.',
    frage: 'Womit fängt man bei KI in einem kleinen Betrieb an?',
    antwort: 'Mit einer einzigen Aufgabe, die oft vorkommt und klar geregelt ist, etwa Terminbestätigungen oder das Ablegen von Rechnungen. Technik-Lanz prüft mit Betrieben in Hohberg, welche das ist.',
    h2: 'Klein anfangen',
    text: `<p>Schreiben Sie eine Woche lang mit, welche Aufgaben sich wiederholen. Aus dieser Liste wählen wir gemeinsam die mit dem besten Verhältnis aus Nutzen und Aufwand. So läuft die <a href="/ki-beratung/">KI-Beratung</a>: erst verstehen, dann bauen.</p>`,
    faq: [['Muss ich vorher etwas vorbereiten?', 'Nein. Eine kurze Liste der lästigsten Aufgaben hilft, ist aber keine Bedingung.'], ['Sind Termine in Diersburg möglich?', 'Ja, ebenso in Hofweier und Niederschopfheim.']],
    nachbarn: ['friesenheim', 'schutterwald', 'offenburg'],
  },
  {
    slug: 'schutterwald', name: 'Schutterwald', teaser: 'Mit Höfen und Langhurst, bei Offenburg',
    description: 'Software und KI-Automatisierung für Unternehmen in Schutterwald, Höfen und Langhurst. Prozess-Check, Schnittstellen, Schulung.',
    lead: 'Schutterwald liegt etwa sechs Kilometer von Offenburg entfernt, mit Höfen und Langhurst. Die Gemeinde hat zwei große Gewerbegebiete und ist am interkommunalen Gewerbegebiet H3 beteiligt.',
    frage: 'Wie lässt sich die Auftragsabwicklung digitalisieren?',
    antwort: 'Schritt für Schritt: Anfrage, Angebot, Auftrag und Rechnung bekommen einen gemeinsamen Datenstand, damit nichts doppelt erfasst wird. Technik-Lanz setzt das mit Betrieben in Schutterwald um.',
    h2: 'Ein Stand für alle statt fünf Listen',
    text: `<p>Wachsen Betriebe, wachsen oft auch die Excel-Dateien. Eine zentrale Anwendung zeigt, welcher Auftrag wo steht, und erinnert an offene Punkte. Grundlage ist die <a href="/prozessautomatisierung/">Prozessautomatisierung</a>; Kosten erklärt die Seite <a href="/softwareentwicklung-kosten/">Softwareentwicklung Kosten</a>.</p>`,
    faq: [['Können bestehende Excel-Listen übernommen werden?', 'In der Regel ja, nach einer Bereinigung der Daten.'], ['Kommen Sie nach Langhurst und Höfen?', 'Ja, Termine sind in allen drei Ortsteilen möglich.']],
    nachbarn: ['offenburg', 'hohberg', 'neuried'],
  },
  {
    slug: 'appenweier', name: 'Appenweier', teaser: 'Mit Urloffen und Nesselried',
    description: 'KI-Automatisierung und Software für Betriebe in Appenweier, Urloffen und Nesselried: Dokumente, Qualitätsdaten, Schnittstellen.',
    lead: 'Appenweier ist ein Bahnknoten rund sieben Kilometer nördlich von Offenburg. Mit Urloffen – bekannt für seinen Meerrettich – und Nesselried reicht die Gemeinde von der Ebene bis in die Rebberge.',
    frage: 'Kann man Nachweise und Protokolle automatisch ablegen?',
    antwort: 'Ja. Formulare werden digital ausgefüllt, mit Datum versehen und auffindbar gespeichert. Technik-Lanz baut solche Abläufe für Betriebe in Appenweier, Urloffen und Nesselried.',
    h2: 'Dokumentation ohne Aktenordner',
    text: `<p>Ob Lebensmittel, Verpackung oder Werkstatt: Viele Betriebe müssen nachweisen, was wann geprüft wurde. Eine digitale Checkliste erinnert an fällige Einträge und liefert den Ausdruck auf Knopfdruck. Fachliche Vorgaben Ihrer Branche bringen Sie ein, die Technik übernehme ich.</p>`,
    faq: [['Ersetzt das eine Zertifizierung?', 'Nein. Es erleichtert die Dokumentation, die Anforderungen klären Sie mit Ihrer Prüfstelle.'], ['Kommen Sie auch nach Urloffen?', 'Ja, und ebenso nach Nesselried.']],
    nachbarn: ['willstaett', 'offenburg', 'oberkirch'],
  },
  {
    slug: 'willstaett', name: 'Willstätt', teaser: 'Sand, Legelshurst, Eckartsweier, Hesselhurst',
    description: 'Software, Schnittstellen und KI für Unternehmen in Willstätt, Sand, Legelshurst, Eckartsweier und Hesselhurst.',
    lead: 'Willstätt liegt an der B 28 zwischen Offenburg und Straßburg, mit Sand, Legelshurst, Eckartsweier und Hesselhurst. Industrie, Handel und Handwerk sind hier eng beieinander.',
    frage: 'Wie lassen sich Daten zwischen Warenwirtschaft und Büro austauschen?',
    antwort: 'Mit einer Schnittstelle, die Daten nach festen Regeln überträgt und Fehler meldet. Technik-Lanz entwickelt solche Verbindungen für Betriebe in Willstätt und den Ortsteilen.',
    h2: 'Verlässlich statt nur automatisch',
    text: `<p>Eine gute Schnittstelle schreibt mit, was übertragen wurde, und meldet sich, wenn etwas fehlt – sonst bemerkt man Lücken erst Wochen später. So plane ich <a href="/schnittstellen-api-integration/">API-Integrationen</a>, meist mit Python.</p>`,
    faq: [['Was, wenn mein Programm keine Schnittstelle hat?', 'Oft gibt es Export- oder Importdateien, die sich automatisieren lassen. Das prüfen wir vorab.'], ['Sind Termine in Legelshurst oder Sand möglich?', 'Ja, in allen Ortsteilen von Willstätt.']],
    nachbarn: ['kehl', 'appenweier', 'offenburg'],
  },
  {
    slug: 'kehl', name: 'Kehl', teaser: 'Grenzstadt am Rhein gegenüber von Straßburg',
    description: 'KI-Automatisierung und Softwareentwicklung für Unternehmen in Kehl, Kork, Goldscheuer, Auenheim und Bodersweier.',
    lead: 'Kehl liegt gegenüber von Straßburg, mit Rheinhafen, Industrie und viel Einzelhandel. Zur Stadt gehören unter anderem Auenheim, Bodersweier, Goldscheuer, Kork und Leutesheim.',
    frage: 'Gibt es KI-Beratung für Unternehmen in Kehl?',
    antwort: 'Ja. Technik-Lanz aus Lahr berät Betriebe in Kehl und den Ortschaften persönlich oder per Videocall: Prozess-Check, mehrsprachige Kundenanfragen, Dokumentenverarbeitung und eigene Webanwendungen.',
    h2: 'Handel und Logistik an der Grenze',
    text: `<p>Kundschaft aus Deutschland und Frankreich, Liefertermine, Rückfragen zu Beständen: Viele Nachrichten lassen sich vorsortieren und in der passenden Sprache beantworten. Für Betriebe rund um den Hafen geht es häufig um Frachtpapiere und Terminlisten, die automatisch erfasst werden können.</p>`,
    faq: [['Fahren Sie von Lahr nach Kehl?', 'Ja, nach Absprache. Viele Schritte lassen sich zusätzlich per Videocall erledigen.'], ['Kann ein Chatbot Deutsch und Französisch?', 'Ja, das ist möglich. Die Antworten sollten auf Ihren eigenen Informationen beruhen und getestet werden.']],
    nachbarn: ['willstaett', 'neuried', 'offenburg'],
  },
  {
    slug: 'gengenbach', name: 'Gengenbach', teaser: 'Kinzigtal: Reichenbach, Schwaibach, Bermersbach',
    description: 'Software und KI für Weingüter, Gastgeber und Betriebe in Gengenbach, Reichenbach, Schwaibach und Bermersbach.',
    lead: 'Die ehemalige Reichsstadt Gengenbach liegt an Kinzig und Schwarzwaldbahn, etwa zehn Kilometer südöstlich von Offenburg. Weinbau und Tourismus spielen hier eine große Rolle.',
    frage: 'Wie können Weingüter und Gastgeber Anfragen schneller beantworten?',
    antwort: 'Mit vorbereiteten Antworten und einer Automatik, die Termine, Proben oder Buchungsanfragen erfasst. Technik-Lanz richtet das für Betriebe in Gengenbach und den Ortsteilen ein – die Zusage geben weiterhin Sie.',
    h2: 'Mehr Zeit für Gäste',
    text: `<p>Gerade in der Fasend und in der Ferienzeit kommt vieles gleichzeitig. Wenn Gruppenanfragen strukturiert eingehen – Datum, Personenzahl, Wunsch –, entfällt das Nachfragen. Das lässt sich mit einem Formular und einem <a href="/ki-assistent-chatbot/">KI-Assistenten</a> umsetzen.</p>`,
    faq: [['Antwortet die KI selbstständig an Gäste?', 'Nur wenn Sie das möchten. Üblich ist zunächst ein Entwurf, den Sie freigeben.'], ['Kommen Sie nach Reichenbach oder Bermersbach?', 'Ja, auch nach Schwaibach.']],
    nachbarn: ['offenburg', 'haslach', 'oberkirch'],
  },
  {
    slug: 'haslach', name: 'Haslach im Kinzigtal', teaser: 'Mit Bollenbach und Schnellingen',
    description: 'IT, Software und KI-Automatisierung für Betriebe in Haslach im Kinzigtal, Bollenbach und Schnellingen. Vor Ort nach Absprache.',
    lead: 'Haslach liegt dort, wo das Kinzigtal nach Nordwesten abknickt, an B 33, B 294 und Schwarzwaldbahn. Zur Stadt mit der geschützten Altstadt gehören Bollenbach und Schnellingen.',
    frage: 'Geht Softwarebetreuung auch ohne ständige Anfahrt?',
    antwort: 'Ja. Entwicklung und Pflege laufen überwiegend per Fernzugriff, für den Start und die Einweisung sind nach Absprache Termine in Haslach möglich. Die erste Einschätzung am Telefon ist kostenlos.',
    h2: 'Zusammenarbeit über das Tal hinweg',
    text: `<p>Ein Termin vor Ort zum Verstehen der Abläufe, danach kurze Videocalls mit Zwischenständen: So bleibt der Aufwand für Anfahrten klein. Sie sehen früh eine funktionierende erste Version und sagen, was fehlt.</p>`,
    faq: [['Wie schnell melden Sie sich?', 'Werktags (Mo–Fr) innerhalb von 24 Stunden.'], ['Gehören Bollenbach und Schnellingen dazu?', 'Ja, beide Stadtteile.']],
    nachbarn: ['gengenbach', 'seelbach', 'offenburg'],
  },
  {
    slug: 'oberkirch', name: 'Oberkirch', teaser: 'Renchtal mit neun Stadtteilen',
    description: 'KI-Automatisierung und Software für Betriebe in Oberkirch im Renchtal: Obst- und Weinbau, Industrie, Handwerk.',
    lead: 'Oberkirch liegt am Eingang des Renchtals und hat neben der Kernstadt neun Stadtteile, von Nußbach über Stadelhofen bis Ödsbach. Obst- und Weinbau stehen neben Papierindustrie und Maschinenbau.',
    frage: 'Lässt sich Saisonarbeit mit Software besser planen?',
    antwort: 'Ja. Einsätze, Stunden und Liefermengen können an einer Stelle erfasst und für Abrechnung oder Abnehmer ausgewertet werden. Technik-Lanz entwickelt solche Werkzeuge auch für Betriebe in Oberkirch.',
    h2: 'Wenn in der Ernte alles gleichzeitig kommt',
    text: `<p>In der Saison bleibt keine Zeit für Nacharbeit am Schreibtisch. Was vorher eingerichtet ist – Erfassung per Handy, automatische Summen, fertige Lieferbelege –, trägt dann. Planen Sie deshalb besser in den ruhigeren Monaten.</p>`,
    faq: [['Kommen Sie ins Renchtal?', 'Ja, nach Absprache; viele Abstimmungen gehen per Videocall.'], ['Gibt es auch Infos zum Internet in Oberkirch?', 'Ja, im <a href="/ratgeber/ortenau/oberkirch/">Ratgeber Glasfaser und Internet in Oberkirch</a>.']],
    nachbarn: ['appenweier', 'achern', 'offenburg'],
  },
  {
    slug: 'achern', name: 'Achern', teaser: 'Nördliche Ortenau mit Oberachern, Fautenbach, Gamshurst',
    description: 'Softwareentwicklung und KI-Automatisierung für Unternehmen in Achern, Oberachern, Fautenbach, Gamshurst und Önsbach.',
    lead: 'Achern liegt am Fuß der Hornisgrinde an A 5 und Rheintalbahn. Zur Stadt gehören unter anderem Oberachern, Fautenbach, Gamshurst, Mösbach und Önsbach – mit Betrieben aus Metallverarbeitung, Maschinenbau und Handwerk.',
    frage: 'Gibt es individuelle Software für Zulieferer und Werkstätten?',
    antwort: 'Ja. Technik-Lanz entwickelt Webanwendungen für Auftragsstatus, Prüfprotokolle oder Wissensablage, passend zum Ablauf im Betrieb. Für Unternehmen in Achern vor allem per Videocall, Termine nach Absprache.',
    h2: 'Wissen sichern und schnell finden',
    text: `<p>Einstellwerte, Anleitungen, frühere Reklamationen: Oft weiß es nur eine Person. Eine durchsuchbare Wissensablage, auf Wunsch mit KI-Suche über die eigenen Dokumente, macht das für das Team verfügbar. Mehr unter <a href="/ki-agenten-mittelstand/">KI-Agenten im Mittelstand</a>.</p>`,
    faq: [['Bleiben Konstruktions- und Kundendaten im Haus?', 'Das ist planbar, etwa mit Betrieb auf eigenen Servern. Wir legen es vor Projektstart fest.'], ['Ist Achern nicht zu weit?', 'Nein. Der Großteil läuft online, für wichtige Termine komme ich nach Absprache.']],
    nachbarn: ['oberkirch', 'appenweier', 'offenburg'],
  },
]

const namen: Record<string, string> = { lahr: 'Lahr', offenburg: 'Offenburg', ...Object.fromEntries(ORTSDATEN.map((o) => [o.slug, o.name])) }
const pfad = (slug: string) => `/ki-automatisierung-${slug}/`

/** Für Übersichtsseite, Schema und Footer */
export const ORTSLISTE = ORTSDATEN.map((o) => ({ name: o.name, path: pfad(o.slug), teaser: o.teaser }))

export const ortsSeiten: Seite[] = ORTSDATEN.map((o) => ({
  path: pfad(o.slug), typ: 'ort', stand: STAND_ORTE, prio: 0.7, service: 'KI und Automatisierung', gebiet: o.name, icon: 'region',
  title: `KI-Automatisierung & Software ${o.name} | Technik-Lanz`,
  description: o.description,
  h1: `KI-Automatisierung und Software in ${o.name}`,
  kurz: o.name, teaser: o.teaser,
  crumbs: [L, O, { name: o.name, path: pfad(o.slug) }],
  weiter: o.nachbarn.map(pfad),
  inhalt: `
<p class="lead">${o.lead}</p>

<div class="antwort"><p class="antwort-frage">${o.frage}</p>
<p>${o.antwort}</p></div>

{{kontakt:ki}}

<h2>${o.h2}</h2>
${o.text}

<h2>In der Nähe</h2>
<p>Auch für Betriebe in ${o.nachbarn.map((n) => `<a href="${pfad(n)}">${namen[n]}</a>`).join(', ')}. Alle Orte: <a href="/ki-automatisierung-ortenau/">Einsatzgebiet Ortenau</a>.</p>
`,
  faq: o.faq,
}))
