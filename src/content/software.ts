// Softwareentwicklung, Webanwendungen und KI-Agenten (Ergänzung Dezember 2026).
// Regeln: keine erfundenen Referenzen, Kundenzahlen, Preise oder Ergebnisse. Unbelegtes nur als <!-- TODO --> markieren.
import { type Crumb, type Seite } from './basis'

const D = '2026-12-21'
const S: Crumb = { name: 'Softwareentwicklung', path: '/softwareentwicklung/' }
const GEBIET = 'Lahr, Offenburg und Ortenau'
const link = (p: string, t: string) => `<a href="${p}">${t}</a>`

export const softwareSeiten: Seite[] = [
  // ───────────────────────── Leistung: Softwareentwicklung ─────────────────────────
  {
    path: '/softwareentwicklung/', typ: 'hub', stand: D, prio: 0.95, service: 'Individuelle Softwareentwicklung', gebiet: GEBIET, icon: 'monitor',
    title: 'Softwareentwicklung Lahr & Offenburg: individuell | Technik-Lanz',
    description: 'Individuelle Softwareentwicklung und Webanwendungen mit Python, Django und React für Unternehmen in Lahr, Offenburg und der Ortenau. Erstgespräch kostenlos.',
    h1: 'Individuelle Softwareentwicklung und Webanwendungen',
    kurz: 'Softwareentwicklung', teaser: 'Maßgeschneiderte Software mit Python, Django, React', crumbs: [S],
    weiter: ['/individuelle-software-oder-standardsoftware/', '/python-django-unternehmenssoftware/', '/softwareentwicklung-kosten/'],
    kern: [
      'Software, die zu Ihren Abläufen passt, statt Abläufe an Software anzupassen.',
      'Moderne, wartbare Technik: Python und Django im Backend, React im Frontend.',
      'Kleine Schritte mit früh sichtbaren Ergebnissen, Quellcode und Dokumentation inklusive.',
    ],
    inhalt: `
<p class="lead">Manche Aufgaben passen in keine Standardsoftware: eine interne Verwaltung, ein Kundenportal, eine Schnittstelle zwischen zwei Programmen, die nicht miteinander sprechen. Ich entwickle dafür maßgeschneiderte Software und Webanwendungen für Unternehmen, Vereine und Organisationen in Lahr, Offenburg und der Ortenau – und darüber hinaus per Videocall.</p>

<div class="antwort"><p class="antwort-frage">Wer entwickelt individuelle Software in Lahr und Offenburg?</p>
<p>Technik-Lanz von Daniel Lanz aus Lahr ist ein unabhängiger Entwicklungspartner für individuelle Softwareentwicklung, Webanwendungen und KI-Automatisierung. Eingesetzt werden vor allem Python, Django und React. Die Zusammenarbeit beginnt mit einem kostenlosen Erstgespräch am Telefon, eine Rückmeldung kommt werktags innerhalb von 24 Stunden.</p></div>

{{kontakt:ki}}

<h2>Was ich entwickle</h2>
<div class="karten">
  <a class="karte" href="/softwareentwicklung/#webanwendungen"><strong>Webanwendungen</strong><span>Verwaltung, Portale und Werkzeuge, die im Browser laufen, ohne Installation</span></a>
  <a class="karte" href="/softwareentwicklung/#schnittstellen"><strong>Schnittstellen &amp; Integration</strong><span>Bestehende Programme verbinden und Daten automatisch übergeben</span></a>
  <a class="karte" href="/softwareentwicklung/#ki"><strong>KI in Ihrer Software</strong><span>Dokumente auslesen, Texte entwerfen, Anfragen sortieren, mit Prüfung durch Menschen</span></a>
  <a class="karte" href="/softwareentwicklung/#pflege"><strong>Weiterentwicklung &amp; Pflege</strong><span>Bestehende Software erweitern, aufräumen und stabil halten</span></a>
</div>

<h2 id="webanwendungen">Webanwendungen nach Maß</h2>
<p>Eine Webanwendung läuft im Browser und ist damit auf jedem Rechner, Tablet und Handy erreichbar. Typische Beispiele sind Verwaltungen für Mitglieder, Aufträge oder Material, Anfrage- und Buchungsportale, interne Dashboards mit Auswertungen oder ein Bereich, in dem Kunden Unterlagen einsehen. Das Backend baue ich in der Regel mit ${link('/python-django-unternehmenssoftware/', 'Python und Django')}, die Oberfläche mit React, wenn sie interaktiv sein soll. Für einfachere Seiten reicht oft weniger Technik – ich wähle, was zu Ihrer Aufgabe passt, nicht, was gerade modern klingt.</p>

<h2 id="schnittstellen">Schnittstellen und Integration</h2>
<p>Häufig steckt der Aufwand nicht in einem neuen Programm, sondern darin, dass vorhandene Programme nicht zusammenarbeiten: Daten werden von Hand aus der Buchhaltung in eine Tabelle und von dort ins Kundensystem getippt. Wo Ihre Software Schnittstellen oder Exporte anbietet, verbinde ich sie, sodass Daten automatisch fließen. Ob das möglich ist, klären wir im Erstgespräch und – falls nötig – in einem kurzen technischen Check, bevor Sie Geld ausgeben.</p>

<h2 id="ki">KI-Funktionen in Ihrer Software</h2>
<p>Wo es sinnvoll ist, binde ich KI-Dienste wie die OpenAI-Schnittstelle in Anwendungen ein: eingehende Dokumente und E-Mails auslesen und vorsortieren, Antwortentwürfe erstellen, Texte zusammenfassen. Wichtig ist dabei das Rundherum: Ein Mensch prüft Ergebnisse, die zählen, unsichere Fälle werden markiert, und personenbezogene Daten gehen nur in Dienste, die dafür geeignet sind (siehe ${link('/ki-datenschutz/', 'KI und Datenschutz')}). Mehr zu Abläufen und Beratung auf der Seite ${link('/ki-automatisierung/', 'KI und Automatisierung')}.</p>

<h2 id="pflege">Weiterentwicklung bestehender Software</h2>
<p>Sie haben bereits eine Anwendung, die ein Dienstleister gebaut hat oder die über Jahre gewachsen ist, und es traut sich niemand mehr heran? Ich sehe mir den Code an und sage ehrlich, ob sich Erweitern, Aufräumen oder Neubau lohnt. Erweiterungen kommen in kleinen Schritten, mit Tests, wo es sich lohnt, damit bestehende Funktionen nicht kaputtgehen.</p>

<h2>So läuft ein Projekt ab</h2>
<ol>
  <li><strong>Erstgespräch (kostenlos):</strong> Welche Aufgabe soll die Software lösen, wer arbeitet damit, was gibt es schon? 10 bis 15 Minuten am Telefon.</li>
  <li><strong>Anforderungen klären:</strong> Wir schreiben auf, was die erste Version können muss – und was bewusst später kommt. Daraus entsteht ein Angebot, nach Aufwand oder als Festpreis für einen klar abgegrenzten Umfang.</li>
  <li><strong>Umsetzung in kleinen Schritten:</strong> Sie sehen früh lauffähige Zwischenstände und können korrigieren, bevor es teuer wird.</li>
  <li><strong>Inbetriebnahme und Einweisung:</strong> Ich richte alles ein, erkläre es Ihrem Team und dokumentiere, wie es funktioniert.</li>
  <li><strong>Betrieb und Weiterentwicklung:</strong> Auf Wunsch betreue ich die Software weiter: Updates, Sicherungen, Erweiterungen.</li>
</ol>

<h2>Für wen ist das gedacht?</h2>
<p>Für kleine und mittlere Unternehmen, Handwerksbetriebe, Büros, Dienstleister, Vereine und Gemeinden, die eine Aufgabe haben, für die es keine passende Standardlösung gibt – oder bei denen Standardsoftware mehr Anpassung und Umwege kostet, als sie spart. Wann sich individuelle Entwicklung lohnt und wann nicht, steht in ${link('/individuelle-software-oder-standardsoftware/', 'Individuelle Software oder Standardsoftware?')}. Wovon der Preis abhängt, lesen Sie unter ${link('/softwareentwicklung-kosten/', 'Was kostet individuelle Softwareentwicklung?')}.</p>

<h2>Was ich nicht anbiete</h2>
<p>Ich bin ein Ein-Mann-Betrieb. Großprojekte mit Teams in zweistelliger Größe, Rund-um-die-Uhr-Betrieb mit Rufbereitschaft oder Hardware-Entwicklung sind nicht mein Feld. Wenn Ihr Vorhaben dafür zu groß ist, sage ich es im Erstgespräch und nenne, was ich stattdessen empfehle.</p>

<h2 id="einsatzgebiet">Einsatzgebiet</h2>
<p>Mein Sitz ist <strong>Lahr</strong>. Besprechungen vor Ort sind in Lahr, Offenburg und im übrigen Ortenaukreis möglich. Entwicklung und Abstimmung laufen größtenteils remote, deshalb arbeite ich auch für Auftraggeber außerhalb der Region.</p>
<!-- TODO Referenzprojekte ergänzen, sobald der Inhaber sie freigibt (Auftraggeber, Aufgabe, Technik, ggf. Zitat). Nichts erfinden. -->
`,
    faq: [
      ['Welche Technologien setzen Sie ein?', 'Schwerpunkt sind Python und Django für das Backend und React für interaktive Oberflächen. Dazu kommen je nach Aufgabe Datenbanken wie PostgreSQL, Schnittstellen (REST) und KI-Dienste wie die OpenAI-Schnittstelle. Technik wähle ich nach Aufgabe, nicht nach Vorliebe.'],
      ['Wer besitzt den Quellcode?', 'Das regeln wir im Angebot vorab. Üblich ist, dass Sie die Software und den Quellcode nutzen dürfen und Dokumentation erhalten, damit Sie nicht von mir abhängig sind. Eine rechtsverbindliche Regelung gehört in den Vertrag.'],
      ['Wie lange dauert ein Projekt?', 'Das hängt vom Umfang ab. Ein kleines Werkzeug oder eine Schnittstelle kann in Wochen stehen, eine umfangreichere Verwaltungssoftware braucht Monate. Ich arbeite in Etappen, sodass Sie früh etwas Nutzbares sehen.'],
      ['Arbeiten Sie nur in der Ortenau?', 'Der Schwerpunkt liegt auf Lahr, Offenburg und der Ortenau, wo auch Termine vor Ort möglich sind. Entwicklung und Abstimmung funktionieren auch per Videocall.'],
      ['Können Sie bestehende Software übernehmen?', 'Oft ja. Ich schaue mir den Code an, bewerte Zustand und Aufwand und sage ehrlich, ob sich Weiterentwicklung lohnt oder ein Neubau sinnvoller ist.'],
      ['Was kostet das Erstgespräch?', 'Nichts. Die telefonische Ersteinschätzung dauert 10 bis 15 Minuten und ist kostenlos und unverbindlich.'],
    ],
  },

  // ───────────────────────── Artikel: individuell oder Standard ─────────────────────────
  {
    path: '/individuelle-software-oder-standardsoftware/', typ: 'artikel', stand: D, prio: 0.8,
    title: 'Individuelle Software oder Standardsoftware? Entscheidungshilfe',
    description: 'Wann lohnt sich individuelle Software, wann reicht Standardsoftware? Kriterien, Kosten über die Jahre und Checkliste für kleine und mittlere Betriebe.',
    h1: 'Individuelle Software oder Standardsoftware: Was passt zu Ihrem Betrieb?',
    kurz: 'Individuell oder Standard?', teaser: 'Entscheidungshilfe mit Checkliste', crumbs: [S, { name: 'Individuell oder Standard', path: '/individuelle-software-oder-standardsoftware/' }],
    weiter: ['/softwareentwicklung/', '/softwareentwicklung-kosten/', '/python-django-unternehmenssoftware/'],
    inhalt: `
<p class="lead">Die ehrliche Antwort lautet fast immer: Standardsoftware zuerst prüfen. Individuelle Entwicklung lohnt sich dort, wo Ihr Ablauf ein echter Wettbewerbsvorteil ist oder wo Standardlösungen dauerhaft Umwege erzwingen. Mit den folgenden Kriterien entscheiden Sie fundiert.</p>

<div class="antwort"><p class="antwort-frage">Wann lohnt sich individuelle Softwareentwicklung statt Standardsoftware?</p>
<p>Individuelle Software lohnt sich, wenn Ihr Ablauf von gängigen Abläufen abweicht, Standardprogramme sich nur mit teuren Umwegen anpassen lassen, mehrere Systeme per Hand verbunden werden oder die Lizenzkosten pro Nutzer dauerhaft höher sind als Entwicklung und Betrieb. Wenn eine Standardlösung 80 bis 90 Prozent Ihrer Anforderungen abdeckt, ist sie meist die bessere Wahl.</p></div>

<h2>Wofür Standardsoftware gut ist</h2>
<ul>
  <li><strong>Gelöste Aufgaben:</strong> Buchhaltung, Lohn, Kalender, E-Mail oder Warenwirtschaft für gängige Branchen sind tausendfach erprobt und rechtlich aktuell gehalten.</li>
  <li><strong>Schneller Start:</strong> Sie können sofort loslegen und lernen mit Anleitungen und Support, ohne dass etwas gebaut werden muss.</li>
  <li><strong>Gepflegt von anderen:</strong> Updates, Sicherheitslücken und gesetzliche Änderungen übernimmt der Hersteller.</li>
</ul>

<h2>Wofür individuelle Software gut ist</h2>
<ul>
  <li><strong>Besondere Abläufe:</strong> Ihr Geschäft funktioniert anders als das der Masse, und genau darin liegt Ihr Vorteil.</li>
  <li><strong>Systeme verbinden:</strong> Daten wandern per Hand zwischen Programmen. Eine Schnittstelle oder ein kleines Werkzeug dazwischen spart dauerhaft Zeit.</li>
  <li><strong>Eigene Oberflächen:</strong> Mitarbeiter oder Kunden sollen genau das sehen und tun können, was sie brauchen, nicht mehr.</li>
  <li><strong>Kostenstruktur:</strong> Bei vielen Nutzern können Lizenzgebühren pro Kopf über Jahre mehr kosten als eine gezielt gebaute Lösung. Das ist aber kein Automatismus, deshalb lohnt sich die Rechnung.</li>
</ul>

<h2>Checkliste: Sprechen diese Punkte für individuelle Software?</h2>
<ul>
  <li>Sie nutzen eine Standardlösung, aber mehr als die Hälfte der Arbeit läuft daneben in Tabellen oder per Hand.</li>
  <li>Die Anpassung der Standardsoftware wäre aufwendig, und danach hängen Sie beim Update fest.</li>
  <li>Mehrere Personen pflegen dieselben Daten doppelt in verschiedenen Programmen.</li>
  <li>Der Ablauf ist stabil und wird in den nächsten Jahren in ähnlicher Form bleiben.</li>
  <li>Es gibt jemanden bei Ihnen, der Anforderungen beschreiben und Ergebnisse abnehmen kann.</li>
  <li>Sie können Zeit und Budget für Abstimmung und Tests einplanen.</li>
</ul>
<p>Treffen mehrere dieser Punkte zu, lohnt sich ein Gespräch. Treffen sie nicht zu, ist Standardsoftware (eventuell mit einer kleinen Anpassung oder einem ${link('/prozessautomatisierung/', 'automatisierten Workflow')}) meist die klügere Wahl.</p>

<h2>Der Mittelweg: Standard plus Maßarbeit</h2>
<p>Es muss selten das eine oder andere sein. Oft behalten Betriebe ihre Standardsoftware für das Gängige und ergänzen gezielt, was fehlt: eine Schnittstelle, einen Import, ein Kundenportal, eine automatische Auswertung. Das ist günstiger und risikoärmer als ein komplettes Neuprodukt, und Sie müssen nicht alles auf einmal umstellen.</p>

<h2>Risiken bei individueller Software</h2>
<ul>
  <li><strong>Abhängigkeit:</strong> Wer sie gebaut hat, kennt sie am besten. Dokumentation, saubere Technik und Quellcode-Zugang verringern dieses Risiko.</li>
  <li><strong>Pflege:</strong> Software braucht Updates und Sicherungen, dauerhaft. Das gehört in die Kostenplanung (mehr dazu bei ${link('/softwareentwicklung-kosten/', 'Kosten der Softwareentwicklung')}).</li>
  <li><strong>Umfang:</strong> Wünsche wachsen. Eine klare erste Version und eine Liste für „später“ halten das Projekt beherrschbar.</li>
</ul>
<p>Sie sind unsicher, in welche Richtung es bei Ihnen geht? Im kostenlosen Erstgespräch prüfe ich ehrlich, ob individuelle ${link('/softwareentwicklung/', 'Softwareentwicklung')} überhaupt Sinn ergibt – oder ob Sie mit vorhandenen Mitteln besser fahren.</p>
{{kontakt:ki}}
`,
    faq: [
      ['Ist individuelle Software immer teurer?', 'Am Anfang meist ja, über mehrere Jahre nicht zwingend. Entscheidend sind Lizenzkosten pro Nutzer, Aufwand für Anpassungen und der Zeitverlust durch Umwege. Eine Rechnung über drei bis fünf Jahre zeigt das ehrlicher als der reine Einstiegspreis.'],
      ['Kann ich klein anfangen?', 'Ja, und das ist sinnvoll. Eine erste Version mit den wichtigsten Funktionen zeigt früh, ob die Lösung trägt. Weitere Funktionen kommen danach, nach Bedarf.'],
      ['Was passiert, wenn der Entwickler ausfällt?', 'Mit Dokumentation, verbreiteter Technik wie Python und Django und Zugang zum Quellcode kann ein anderer Entwickler die Software übernehmen. Das sollten Sie vor Projektbeginn schriftlich regeln.'],
    ],
  },

  // ───────────────────────── Artikel: Python und Django ─────────────────────────
  {
    path: '/python-django-unternehmenssoftware/', typ: 'artikel', stand: D, prio: 0.75,
    title: 'Python und Django für Unternehmenssoftware: Warum?',
    description: 'Warum Python und Django für Verwaltung, Portale und Automatisierung sinnvoll sind: Stärken, Grenzen, Sicherheit, Wartbarkeit und typische Einsatzfälle.',
    h1: 'Python und Django für Unternehmenssoftware: Stärken, Grenzen, Einsatzfälle',
    kurz: 'Python & Django', teaser: 'Wann die Technik passt – und wann nicht', crumbs: [S, { name: 'Python & Django', path: '/python-django-unternehmenssoftware/' }],
    weiter: ['/softwareentwicklung/', '/individuelle-software-oder-standardsoftware/', '/ki-agenten-mittelstand/'],
    inhalt: `
<p class="lead">Für Auftraggeber zählt zuerst, dass die Software funktioniert und später jemand sie pflegen kann. Die Technik dahinter entscheidet darüber mit. Dieser Beitrag erklärt, warum Python und Django für viele Unternehmensanwendungen eine solide Wahl sind, und wo andere Werkzeuge besser passen.</p>

<div class="antwort"><p class="antwort-frage">Warum eignen sich Python und Django für Unternehmenssoftware?</p>
<p>Django ist ein ausgereiftes Webframework für Python mit eingebauter Benutzerverwaltung, Datenbankanbindung, Admin-Oberfläche und Sicherheitsfunktionen. Dadurch entstehen Verwaltungs- und Portalanwendungen mit wenig Boilerplate-Code. Python ist weit verbreitet, gut lesbar und zugleich die gängige Sprache für Automatisierung, Datenverarbeitung und KI-Anbindung – so bleibt alles in einer Technik.</p></div>

<h2>Was Django mitbringt</h2>
<ul>
  <li><strong>Benutzer, Rollen und Rechte:</strong> Anmeldung, Passwort-Verwaltung und Berechtigungen sind Teil des Frameworks. Das spart Eigenbau und damit Fehlerquellen.</li>
  <li><strong>Datenbank-Modell mit Migrationen:</strong> Änderungen am Datenmodell werden nachvollziehbar versioniert, auch Jahre später.</li>
  <li><strong>Admin-Oberfläche:</strong> Für interne Datenpflege entsteht schnell eine brauchbare Oberfläche, bevor überhaupt eine eigene gestaltet wird.</li>
  <li><strong>Sicherheitsgrundlagen:</strong> Schutz gegen typische Angriffe wie SQL-Injection, Cross-Site-Scripting und Cross-Site-Request-Forgery ist standardmäßig eingebaut. Das ersetzt keine Sicherheitsprüfung, ist aber eine gute Grundlage.</li>
  <li><strong>Große Gemeinschaft:</strong> Dokumentation, Erweiterungen und Entwickler sind reichlich vorhanden. Das ist wichtig, wenn später jemand anderes übernimmt.</li>
</ul>

<h2>Python als Klammer für Automatisierung und KI</h2>
<p>Dieselbe Sprache, in der die Webanwendung läuft, eignet sich für Skripte, die Dateien verarbeiten, Daten aus anderen Systemen abholen oder KI-Dienste ansprechen. Dadurch müssen Sie nicht zwischen mehreren Technologien und Dienstleistern vermitteln. Auch die Anbindung von KI-Schnittstellen, etwa der von OpenAI, ist in Python gut unterstützt (siehe ${link('/ki-agenten-mittelstand/', 'KI-Agenten im Mittelstand')}).</p>

<h2>Wo React ins Spiel kommt</h2>
<p>Für klassische Verwaltungsseiten genügen serverseitig erzeugte Seiten, die schnell laden und einfach zu pflegen sind. Wenn die Oberfläche stark interaktiv sein soll, etwa mit Live-Aktualisierung, Drag-and-drop, komplexen Formularen oder Diagrammen, setze ich React für das Frontend ein. Django liefert dann die Daten über eine Schnittstelle. Das trennt Oberfläche und Logik sauber und erlaubt später, beides unabhängig zu erweitern.</p>

<h2>Grenzen und Alternativen</h2>
<ul>
  <li><strong>Sehr rechenintensive Echtzeitsysteme</strong> mit extremen Anforderungen an Geschwindigkeit sind nicht das Kerngebiet von Python.</li>
  <li><strong>Vorhandene Landschaft:</strong> Läuft Ihr Haus bereits auf .NET oder Java und gibt es dafür Entwickler, kann es klüger sein, dabei zu bleiben.</li>
  <li><strong>Reine Webseiten:</strong> Für eine Präsentationsseite ohne Verwaltung genügt oft ein einfacheres Werkzeug.</li>
</ul>

<h2>Wartbarkeit: Worauf es wirklich ankommt</h2>
<p>Technik allein macht Software nicht wartbar. Entscheidend sind lesbarer Code, automatische Tests für kritische Funktionen, dokumentierte Einrichtung, regelmäßige Updates der Bibliotheken und regelmäßige Datensicherung. Auch das gehört zu einem seriösen Angebot und sollte vor Projektbeginn besprochen werden. Weitere Orientierung bietet ${link('/softwareentwicklung-kosten/', 'Was kostet individuelle Softwareentwicklung?')}</p>
<p>Das Framework wird als Open-Source-Projekt gepflegt, Dokumentation und Sicherheitshinweise finden Sie auf <a href="https://www.djangoproject.com/" rel="noopener" target="_blank">djangoproject.com</a>.</p>
<p>Wenn Sie wissen möchten, ob Django für Ihr Vorhaben passt: Beschreiben Sie mir Ihr Vorhaben im Erstgespräch. Mehr zu meinem Angebot: ${link('/softwareentwicklung/', 'Softwareentwicklung bei Technik-Lanz')}.</p>
{{kontakt:ki}}
`,
    faq: [
      ['Ist Django für kleine Projekte nicht zu groß?', 'Für ein sehr kleines Werkzeug kann ein Skript genügen. Sobald Benutzer, Rechte und eine Datenbank gebraucht werden, spart Django jedoch Zeit, weil diese Bausteine fertig sind.'],
      ['Wie sicher ist Django?', 'Django bringt wichtige Schutzmechanismen mit und wird aktiv gepflegt. Die Sicherheit einer Anwendung hängt zusätzlich von Konfiguration, Updates, Hosting und sauberer Programmierung ab. Eine Garantie für Fehlerfreiheit gibt es bei keiner Software.'],
      ['Finde ich später jemand anderen für die Wartung?', 'Python und Django sind weit verbreitet. Mit Dokumentation und Quellcode-Zugang kann ein anderer Entwickler die Software übernehmen.'],
    ],
  },

  // ───────────────────────── Artikel: Kosten Softwareentwicklung ─────────────────────────
  {
    path: '/softwareentwicklung-kosten/', typ: 'artikel', stand: D, prio: 0.85,
    title: 'Was kostet individuelle Softwareentwicklung? Preisfaktoren',
    description: 'Was bestimmt den Preis individueller Software? Umfang, Betrieb, Pflege, Festpreis oder Aufwand und Förderung – ehrlich erklärt, ohne Pauschalpreise.',
    h1: 'Was kostet individuelle Softwareentwicklung? Preisfaktoren verständlich erklärt',
    kurz: 'Kosten', teaser: 'Preisfaktoren, Festpreis oder Aufwand', crumbs: [S, { name: 'Kosten', path: '/softwareentwicklung-kosten/' }],
    weiter: ['/softwareentwicklung/', '/individuelle-software-oder-standardsoftware/', '/ki-automatisierung-kosten/'],
    inhalt: `
<p class="lead">Eine Preisliste für individuelle Software gibt es nicht, genauso wenig wie für ein individuell geplantes Haus. Was Sie aber vorab wissen können: wovon der Preis abhängt, wie Sie Angebote vergleichen und wie Sie das Risiko steuern.</p>

<div class="antwort"><p class="antwort-frage">Was kostet individuelle Softwareentwicklung?</p>
<p>Die Kosten hängen vor allem vom Umfang ab: Wie viele Funktionen, Benutzerrollen und Schnittstellen braucht die Software, und wie genau sind die Anforderungen beschrieben? Dazu kommen laufende Kosten für Hosting, Updates und Pflege. Konkrete Beträge nenne ich nach dem kostenlosen Erstgespräch als Festpreis für einen klar abgegrenzten Umfang oder als Aufwandsschätzung, nicht als Pauschalpreis im Voraus.</p></div>

<h2>Was den Preis bestimmt</h2>
<ul>
  <li><strong>Umfang und Funktionen:</strong> Jede Funktion, Rolle und Auswertung kostet Entwicklungs- und Testzeit.</li>
  <li><strong>Schnittstellen:</strong> Die Anbindung an Fremdsysteme ist oft aufwendiger, als es aussieht, vor allem, wenn Schnittstellen schlecht dokumentiert sind.</li>
  <li><strong>Oberfläche:</strong> Eine einfache, zweckmäßige Oberfläche ist günstiger als eine aufwendig gestaltete mit vielen interaktiven Elementen.</li>
  <li><strong>Datenübernahme:</strong> Bestehende Daten aus Tabellen oder Altsystemen zu bereinigen und zu übernehmen, wird häufig unterschätzt.</li>
  <li><strong>Anforderungen an Sicherheit und Datenschutz:</strong> Besonders sensible Daten, Protokollierung und Berechtigungskonzepte erhöhen den Aufwand.</li>
  <li><strong>Abstimmung:</strong> Je schneller Rückmeldungen kommen und je klarer die Anforderungen sind, desto weniger Zeit geht verloren.</li>
</ul>

<h2>Einmalig und laufend</h2>
<ul>
  <li><strong>Einmalig:</strong> Anforderungen klären, Entwicklung, Tests, Datenübernahme, Einrichtung, Einweisung.</li>
  <li><strong>Laufend:</strong> Hosting oder Server, Domain und Zertifikate, Datensicherung, Updates der verwendeten Bibliotheken, Fehlerbehebung und Weiterentwicklung. Für laufende Pflege sollten Sie Zeit und Budget einplanen, denn Software, die nicht gepflegt wird, veraltet und wird unsicher.</li>
</ul>

<h2>Festpreis oder nach Aufwand?</h2>
<p>Beides hat Vor- und Nachteile. Ein <strong>Festpreis</strong> gibt Planungssicherheit, setzt aber klar beschriebene Anforderungen voraus. Änderungen werden dann als Nachtrag besprochen. Bei <strong>Abrechnung nach Aufwand</strong> bleiben Sie flexibel und können während des Projekts nachsteuern, tragen aber das Risiko, dass es länger dauert. Ein guter Mittelweg ist, die erste Version als Festpreis zu vereinbaren und danach in kleinen Etappen nach Aufwand weiterzuarbeiten.</p>

<h2>Wie Sie Angebote vergleichen</h2>
<ul>
  <li>Ist der Umfang so beschrieben, dass Sie ihn nachvollziehen können?</li>
  <li>Sind Tests, Dokumentation, Einweisung und Datenübernahme enthalten?</li>
  <li>Wem gehört der Quellcode, und kann jemand anderes die Software übernehmen?</li>
  <li>Was kostet der Betrieb im Jahr, und was passiert bei Fehlern nach der Abnahme?</li>
  <li>Wird offen gesagt, was nicht enthalten ist?</li>
</ul>

<h2>So halten Sie das Risiko klein</h2>
<p>Beginnen Sie mit einer überschaubaren ersten Version, die den größten Nutzen bringt. Prüfen Sie früh mit echten Daten und echten Anwendern. Erst danach folgen weitere Funktionen. Das ist der Weg, den ich bei ${link('/softwareentwicklung/', 'Softwareprojekten')} empfehle. Ähnliches gilt für ${link('/ki-automatisierung-kosten/', 'Kosten von KI-Automatisierung')}.</p>

<h2>Förderung</h2>
<p>Für Digitalisierungsvorhaben gibt es zeitweise Förderprogramme von Bund und Land. Ob eines passt und aktuell offen ist, erfahren Sie bei Ihrer Kammer, etwa der <a href="https://www.ihk.de/freiburg" rel="noopener" target="_blank">IHK Südlicher Oberrhein</a> oder der Handwerkskammer Freiburg. Anträge müssen meist vor Projektbeginn gestellt werden – fragen Sie also vorher nach.</p>
{{kontakt:ki}}
`,
    faq: [
      ['Können Sie vorab einen Preis nennen?', 'Eine grobe Einschätzung gebe ich im Erstgespräch, sobald ich die Aufgabe verstanden habe. Verbindliche Angebote gibt es nach der Klärung der Anforderungen, damit sie belastbar sind.'],
      ['Gibt es laufende Kosten?', 'Ja: Hosting, Sicherungen und Updates fallen an. Sie können das selbst übernehmen oder mir überlassen. Diese Posten nenne ich vor dem Start transparent.'],
      ['Warum nennen Sie keine Pauschalpreise?', 'Weil Software sehr unterschiedlich ausfällt. Ein Pauschalpreis wäre entweder zu hoch für einfache oder zu niedrig für komplexe Vorhaben. Ich nenne lieber nach der Klärung einen realistischen Preis.'],
    ],
  },

  // ───────────────────────── Artikel: KI-Agenten Mittelstand ─────────────────────────
  {
    path: '/ki-agenten-mittelstand/', typ: 'artikel', stand: D, prio: 0.85,
    title: 'KI-Agenten im Mittelstand: Was sie können und was nicht',
    description: 'Was ist ein KI-Agent, was kann er im Betrieb übernehmen, wo liegen die Grenzen? Praxisnahe Einordnung für kleine und mittlere Unternehmen in der Ortenau.',
    h1: 'KI-Agenten im Mittelstand: Was sie können, was nicht und wie der Einstieg gelingt',
    kurz: 'KI-Agenten', teaser: 'Einordnung ohne Hype', crumbs: [{ name: 'KI & Automatisierung', path: '/ki-automatisierung/' }, { name: 'KI-Agenten', path: '/ki-agenten-mittelstand/' }],
    weiter: ['/wann-lohnt-sich-ein-ki-agent/', '/ki-automatisierung/', '/ki-datenschutz/'],
    inhalt: `
<p class="lead">„KI-Agent“ klingt nach Zukunftsmusik, ist aber im Kern eine praktische Idee: Ein Programm bekommt ein Ziel, nutzt dafür Werkzeuge wie E-Mail, Kalender oder Datenbank und arbeitet mehrere Schritte selbst ab. Was das im Betrieb bedeutet, wo es hilft und wo Vorsicht nötig ist, erkläre ich hier.</p>

<div class="antwort"><p class="antwort-frage">Was ist ein KI-Agent und was kann er im Unternehmen leisten?</p>
<p>Ein KI-Agent ist eine Software, die mit einem Sprachmodell Aufgaben in mehreren Schritten bearbeitet: Er liest zum Beispiel eine Anfrage, sucht passende Daten in Ihren Systemen, erstellt einen Antwortentwurf und legt eine Aufgabe an. Er eignet sich für Abläufe mit viel Text und klaren Regeln. Kritische Entscheidungen sollte weiterhin ein Mensch treffen oder freigeben.</p></div>

<h2>Agent, Workflow, Chatbot: Der Unterschied</h2>
<ul>
  <li><strong>Workflow:</strong> Ein fest definierter Ablauf nach dem Schema „wenn A, dann B“. Zuverlässig, nachvollziehbar, ideal für gleichförmige Aufgaben (siehe ${link('/prozessautomatisierung/', 'Prozessautomatisierung')}).</li>
  <li><strong>Chatbot:</strong> Beantwortet Fragen im Dialog, meist auf Basis Ihrer Inhalte (siehe ${link('/ki-assistent-chatbot/', 'KI-Assistent und Chatbot')}).</li>
  <li><strong>Agent:</strong> Entscheidet selbst, welche Schritte und Werkzeuge nötig sind, um ein Ziel zu erreichen. Das ist flexibler, aber weniger vorhersehbar.</li>
</ul>
<p>Für viele Aufgaben im Mittelstand ist ein gut gebauter Workflow mit einzelnen KI-Schritten die bessere Wahl als ein frei handelnder Agent: günstiger, berechenbarer und leichter zu prüfen.</p>

<h2>Wo ein Agent im Betrieb helfen kann</h2>
<ul>
  <li><strong>Anfragen vorsortieren:</strong> Eingehende Mails lesen, Anliegen erkennen, Daten extrahieren, Entwurf und Aufgabe vorbereiten.</li>
  <li><strong>Dokumente prüfen:</strong> Rechnungen, Lieferscheine oder Verträge auslesen, mit Bestellungen abgleichen und Auffälligkeiten markieren.</li>
  <li><strong>Recherche im eigenen Bestand:</strong> Aus Handbüchern, Angeboten und alten Projekten die passende Information zusammenstellen.</li>
  <li><strong>Berichte vorbereiten:</strong> Daten aus mehreren Quellen sammeln und als Entwurf zusammenfassen.</li>
</ul>
<p>Weitere Beispiele stehen in ${link('/ki-automatisierung-beispiele/', '12 Beispiele für Automatisierung im Betrieb')}.</p>

<h2>Grenzen, die Sie kennen sollten</h2>
<ul>
  <li><strong>Fehler kommen vor:</strong> Sprachmodelle können Falsches überzeugend formulieren. Wichtige Ergebnisse müssen geprüft werden.</li>
  <li><strong>Berechtigungen begrenzen:</strong> Ein Agent sollte nur die Daten und Aktionen erhalten, die er für seine Aufgabe braucht – lesen vor schreiben, Entwürfe vor Versand.</li>
  <li><strong>Nachvollziehbarkeit:</strong> Was der Agent getan hat, muss protokolliert werden, damit Fehler auffindbar sind.</li>
  <li><strong>Datenschutz:</strong> Personenbezogene Daten gehören nur in Dienste mit passender Vereinbarung. Mehr unter ${link('/ki-datenschutz/', 'KI und Datenschutz')}.</li>
  <li><strong>Laufende Kosten:</strong> Jede Nutzung verursacht Gebühren, und Schnittstellen ändern sich. Das gehört in die Kalkulation.</li>
</ul>

<h2>So gelingt der Einstieg</h2>
<ol>
  <li>Eine Aufgabe wählen, die häufig vorkommt, klar beschreibbar ist und bei Fehlern keinen großen Schaden anrichtet.</li>
  <li>Als Entwurfsassistent starten: Der Agent bereitet vor, ein Mensch gibt frei.</li>
  <li>Ergebnisse einige Wochen messen und Fehlerarten sammeln.</li>
  <li>Erst danach Freigaben lockern oder weitere Aufgaben dazunehmen.</li>
</ol>
<p>Ob sich das für Ihren Betrieb lohnt, lesen Sie in ${link('/wann-lohnt-sich-ein-ki-agent/', 'Wann lohnt sich ein eigener KI-Agent?')} Wenn Sie es gemeinsam durchgehen möchten: Das erste Gespräch ist kostenlos. Mehr zur ${link('/softwareentwicklung/', 'Entwicklung individueller Lösungen')} finden Sie hier.</p>
{{kontakt:ki}}
`,
    faq: [
      ['Ersetzt ein KI-Agent Mitarbeiter?', 'In kleinen Betrieben geht es meist darum, Routine abzugeben, damit Zeit für Kunden und Aufträge bleibt. Entscheidungen und Verantwortung bleiben bei Menschen.'],
      ['Brauche ich dafür eigene Server?', 'Nicht zwingend. Je nach Datenlage genügen Cloud-Dienste mit passendem Vertrag. Bei sensiblen Daten kommen Lösungen in der EU oder auf eigenen Servern infrage.'],
      ['Wie sicher ist ein KI-Agent?', 'Das hängt von Berechtigungen, Protokollierung und Prüfschritten ab. Ich begrenze Zugriffe und lasse kritische Aktionen freigeben. Absolute Sicherheit gibt es nicht.'],
    ],
  },

  // ───────────────────────── Artikel: Wann lohnt sich ein KI-Agent ─────────────────────────
  {
    path: '/wann-lohnt-sich-ein-ki-agent/', typ: 'artikel', stand: D, prio: 0.8,
    title: 'Wann lohnt sich ein eigener KI-Agent? Checkliste',
    description: 'Wann lohnt sich ein eigener KI-Agent, wann reicht ein einfacher Workflow? Kriterien, Rechenweg, Warnzeichen und Checkliste für kleine Unternehmen.',
    h1: 'Wann lohnt sich ein eigener KI-Agent? Kriterien, Rechenweg und Warnzeichen',
    kurz: 'Wann lohnt sich ein KI-Agent?', teaser: 'Checkliste und Rechenweg', crumbs: [{ name: 'KI & Automatisierung', path: '/ki-automatisierung/' }, { name: 'Wann lohnt sich ein KI-Agent?', path: '/wann-lohnt-sich-ein-ki-agent/' }],
    weiter: ['/ki-agenten-mittelstand/', '/ki-automatisierung-kosten/', '/ki-beratung/'],
    inhalt: `
<p class="lead">Nicht jede Aufgabe braucht einen KI-Agenten, und nicht jeder Betrieb hat Aufgaben, bei denen er sich rechnet. Mit den folgenden Kriterien prüfen Sie nüchtern, ob sich der Einsatz bei Ihnen lohnt – bevor Sie Geld ausgeben.</p>

<div class="antwort"><p class="antwort-frage">Wann lohnt sich ein eigener KI-Agent?</p>
<p>Ein eigener KI-Agent lohnt sich, wenn eine Aufgabe häufig vorkommt, viel Zeit kostet, aus Text und Entscheidungen nach erkennbaren Regeln besteht und ein Fehler durch Prüfung abgefangen werden kann. Bei seltenen, sehr heiklen oder starr gleichförmigen Aufgaben ist eine Vorlage oder ein einfacher Workflow meist besser.</p></div>

<h2>Fünf Kriterien</h2>
<ol>
  <li><strong>Häufigkeit:</strong> Kommt die Aufgabe täglich oder mehrmals pro Woche vor? Seltene Aufgaben rechnen sich kaum.</li>
  <li><strong>Zeitaufwand:</strong> Kostet jeder Vorgang spürbar Zeit, etwa 10 Minuten oder mehr?</li>
  <li><strong>Struktur:</strong> Gibt es erkennbare Regeln, auch wenn die Eingaben unterschiedlich aussehen (E-Mails, PDFs, Freitext)? Gerade dort spielt KI ihre Stärke aus.</li>
  <li><strong>Fehlertoleranz:</strong> Kann ein Mensch Ergebnisse prüfen oder sind Fehler nicht gravierend? Bei rechtlich oder finanziell heiklen Entscheidungen bleibt die Freigabe beim Menschen.</li>
  <li><strong>Datenlage:</strong> Sind die nötigen Daten zugänglich und dürfen sie datenschutzkonform verarbeitet werden?</li>
</ol>

<h2>Rechenweg</h2>
<p><em>Minuten pro Vorgang × Vorgänge pro Woche × 52 ÷ 60 × Stundenkosten</em> ergibt die jährlichen Kosten der Handarbeit. Davon zieht ein Agent nur einen Teil ab, denn Prüfen und Nacharbeiten bleiben. Vergleichen Sie diesen Teil mit Einrichtung und laufenden Kosten wie in ${link('/ki-automatisierung-kosten/', 'KI-Automatisierung Kosten')} beschrieben. Die Zahlen setzen Sie selbst ein; ich rechne sie im Erstgespräch gern mit Ihnen durch.</p>

<h2>Wann ein einfacher Workflow reicht</h2>
<ul>
  <li>Die Eingaben sind immer gleich aufgebaut (zum Beispiel ein Formular).</li>
  <li>Die Schritte ändern sich nie: Daten übernehmen, Bestätigung senden, Aufgabe anlegen.</li>
  <li>Eine Prüfung per KI bringt keinen Mehrwert, weil nichts „verstanden“ werden muss.</li>
</ul>
<p>Ein Workflow ist dann günstiger, schneller und leichter zu prüfen (siehe ${link('/prozessautomatisierung/', 'Prozessautomatisierung')}).</p>

<h2>Warnzeichen</h2>
<ul>
  <li>Das Ziel ist unklar („wir müssen irgendwas mit KI machen“).</li>
  <li>Die Aufgabe ist nicht einmal von Menschen einheitlich beschrieben.</li>
  <li>Es soll sofort alles automatisch laufen, ohne Prüfphase.</li>
  <li>Versprochen werden feste Einsparungen, bevor jemand Ihre Abläufe angesehen hat.</li>
</ul>

<h2>Empfehlung</h2>
<p>Starten Sie mit einer Aufgabe, die gut passt, und lassen Sie den Agenten zunächst nur Entwürfe liefern. Nach einigen Wochen sehen Sie anhand echter Zahlen, ob und wo sich mehr lohnt. Mehr zu Einsatzfeldern und Grenzen: ${link('/ki-agenten-mittelstand/', 'KI-Agenten im Mittelstand')}. Eine erste Bewertung Ihrer Aufgaben bekommen Sie mit der ${link('/ki-beratung/', 'KI-Beratung')} – das Erstgespräch ist kostenlos.</p>
{{kontakt:ki}}
`,
    faq: [
      ['Ab wie vielen Vorgängen lohnt sich Automatisierung?', 'Eine feste Grenze gibt es nicht. Entscheidend ist die Rechnung aus Zeit pro Vorgang, Häufigkeit und Kosten für Einrichtung und Betrieb. Bei wenigen Vorgängen pro Monat lohnt es sich selten.'],
      ['Kann ich zuerst nur testen?', 'Ja. Ein kleiner Pilot mit einer Aufgabe zeigt, ob es funktioniert, bevor Sie größer investieren.'],
      ['Was, wenn es nicht funktioniert?', 'Dann erfahren Sie es früh und mit geringem Einsatz. Ich sage ehrlich, wenn sich etwas nicht lohnt.'],
    ],
  },

  // ───────────────────────── Leistung: Webentwicklung ─────────────────────────
  {
    path: '/webentwicklung/', typ: 'leistung', stand: D, prio: 0.9, service: 'Webentwicklung', gebiet: GEBIET, icon: 'dokument',
    title: 'Webentwicklung Ortenau: Websites & Webanwendungen | Technik-Lanz',
    description: 'Webentwickler für die Ortenau: schnelle Websites und Webanwendungen mit React und Django, suchmaschinenfreundlich und wartbar. Erstgespräch kostenlos.',
    h1: 'Webentwicklung: Websites und Webanwendungen aus einer Hand',
    kurz: 'Webentwicklung', teaser: 'Websites und Webanwendungen mit React und Django', crumbs: [S, { name: 'Webentwicklung', path: '/webentwicklung/' }],
    weiter: ['/softwareentwicklung/', '/schnittstellen-api-integration/', '/python-django-unternehmenssoftware/'],
    kern: [
      'Schnell, mobil und barrierearm: gute Technik ist die Grundlage für Sichtbarkeit und Anfragen.',
      'Von der Unternehmensseite bis zur Webanwendung mit Benutzerkonten und Datenbank.',
      'Inhalte pflegen Sie selbst, auf Wunsch mit Redaktionssystem für mehrere Personen.',
    ],
    inhalt: `
<p class="lead">Eine Website soll Besuchern in Sekunden zeigen, was Sie anbieten, und sie zu einer Anfrage führen. Eine Webanwendung soll Arbeit abnehmen. Ich entwickle beides für Unternehmen und Organisationen in Lahr, Offenburg und der Ortenau, mit React für die Oberfläche und Python und Django für alles, was dahinter passiert.</p>

<div class="antwort"><p class="antwort-frage">Wer entwickelt Websites und Webanwendungen in der Ortenau?</p>
<p>Technik-Lanz von Daniel Lanz aus Lahr entwickelt Unternehmenswebsites, Redaktionssysteme und Webanwendungen mit React, Python und Django für Betriebe in Lahr, Offenburg und der Ortenau. Der Schwerpunkt liegt auf schnellen, barrierearmen und suchmaschinenfreundlichen Lösungen, die Sie selbst pflegen können.</p></div>

{{kontakt:ki}}

<h2>Was ich entwickle</h2>
<ul>
  <li><strong>Unternehmenswebsites:</strong> klar aufgebaut, mobil optimiert, mit Kontaktformular und sauberer technischer Grundlage für die Suche.</li>
  <li><strong>Redaktionssysteme:</strong> Ihr Team pflegt Texte und Bilder selbst, mit mehreren Zugängen und nachvollziehbarem Änderungsprotokoll.</li>
  <li><strong>Webanwendungen:</strong> Verwaltungen, Portale, Dashboards und Werkzeuge, die im Browser laufen. Mehr dazu unter ${link('/softwareentwicklung/', 'individuelle Softwareentwicklung')}.</li>
  <li><strong>Überarbeitung bestehender Seiten:</strong> Geschwindigkeit, mobile Ansicht, Struktur und Technik verbessern, ohne dass Sie bei null anfangen.</li>
</ul>

<h2>Worauf ich Wert lege</h2>
<ul>
  <li><strong>Geschwindigkeit:</strong> Wenige, gezielt eingesetzte Bibliotheken, optimierte Bilder und schlanker Code. Schnelle Seiten werden häufiger zu Ende gelesen.</li>
  <li><strong>Mobil zuerst:</strong> Die Mehrzahl der Besucher kommt mit dem Smartphone. Menü, Formulare und Schaltflächen müssen dort sofort funktionieren.</li>
  <li><strong>Barrierearmut:</strong> Kontraste, Tastaturbedienung, Beschriftungen und semantisches HTML, damit alle die Seite nutzen können.</li>
  <li><strong>Suchmaschinen und KI-Suche:</strong> Saubere Titel, Überschriften, Sitemap, strukturierte Daten und klare Antworten auf typische Fragen.</li>
  <li><strong>Datenschutz:</strong> Keine unnötigen Tracker, Schriften lokal einbinden, Einwilligung wo nötig. Das ersetzt keine Rechtsberatung.</li>
  <li><strong>Wartbarkeit:</strong> Lesbarer Code, dokumentierte Einrichtung, Zugang zum Quellcode.</li>
</ul>

<h2>Wann sich eine individuelle Webanwendung lohnt</h2>
<p>Wenn ein Baukasten oder ein Standardsystem Ihre Anforderungen nicht abbildet, etwa bei besonderen Abläufen, Benutzerrollen oder Verbindungen zu anderen Programmen, lohnt sich Maßarbeit. Wenn eine einfache Website reicht, sage ich das auch. Entscheidungshilfe: ${link('/individuelle-software-oder-standardsoftware/', 'Individuelle Software oder Standardsoftware?')}</p>

<h2>Ablauf</h2>
<ol>
  <li><strong>Erstgespräch:</strong> Ziel der Seite, Zielgruppe, vorhandene Inhalte (kostenlos, 10 bis 15 Minuten).</li>
  <li><strong>Konzept:</strong> Aufbau, Seitenstruktur und Funktionen. Angebot nach Aufwand oder als Festpreis.</li>
  <li><strong>Umsetzung:</strong> Sie sehen früh einen lauffähigen Stand und geben Rückmeldung.</li>
  <li><strong>Test und Start:</strong> Prüfung auf Smartphone, Tablet und Desktop, Geschwindigkeit und Technik, dann Veröffentlichung.</li>
  <li><strong>Betreuung:</strong> Auf Wunsch Updates, Sicherungen und Weiterentwicklung.</li>
</ol>
<!-- TODO Referenzen mit Link ergänzen, sobald freigegeben. -->
`,
    faq: [
      ['Welche Technik verwenden Sie für Websites?', 'Je nach Aufgabe React für die Oberfläche, Next.js für schnelle, suchmaschinenfreundliche Seiten und Django für Anwendungen mit Datenbank und Benutzerverwaltung. Die Technik richtet sich nach Ihrer Aufgabe.'],
      ['Kann ich Inhalte selbst ändern?', 'Ja. Auf Wunsch baue ich ein Redaktionssystem mit mehreren Zugängen. Für kleine Seiten genügt manchmal eine einfache Pflegemöglichkeit.'],
      ['Übernehmen Sie bestehende Websites?', 'Oft ja. Ich prüfe zuerst Zustand, Geschwindigkeit und Technik und sage ehrlich, ob Überarbeitung oder Neubau sinnvoller ist.'],
      ['Was kostet eine Website?', 'Das hängt vom Umfang ab. Konkrete Beträge nenne ich nach dem Erstgespräch. Die Preisfaktoren stehen unter Kosten der Softwareentwicklung.'],
    ],
  },

  // ───────────────────────── Leistung: Schnittstellen ─────────────────────────
  {
    path: '/schnittstellen-api-integration/', typ: 'leistung', stand: D, prio: 0.85, service: 'Schnittstellen und API-Integration', gebiet: GEBIET, icon: 'automatik',
    title: 'Schnittstellen & API-Integration für Unternehmen | Technik-Lanz',
    description: 'Programme verbinden statt Daten abtippen: Schnittstellen und API-Integration mit Python für Betriebe in Lahr, Offenburg und der Ortenau.',
    h1: 'Schnittstellen und API-Integration: Ihre Programme sprechen miteinander',
    kurz: 'Schnittstellen & API', teaser: 'Programme verbinden, Daten automatisch übergeben', crumbs: [S, { name: 'Schnittstellen & API', path: '/schnittstellen-api-integration/' }],
    weiter: ['/prozessautomatisierung/', '/softwareentwicklung/', '/ki-automatisierung/'],
    kern: [
      'Daten werden einmal erfasst und automatisch dorthin übergeben, wo sie gebraucht werden.',
      'Ich prüfe vorab, ob Ihre Programme Schnittstellen anbieten, bevor Sie Geld ausgeben.',
      'Fehler werden protokolliert und gemeldet, statt unbemerkt Daten zu verlieren.',
    ],
    inhalt: `
<p class="lead">In vielen Betrieben arbeiten gute Programme nebeneinander her: Die Buchhaltung weiß nichts vom Kundensystem, die Anfragen aus dem Formular landen in einem Postfach, und jemand tippt alles von Hand ab. Eine Schnittstelle (API) verbindet diese Programme, sodass Daten automatisch fließen.</p>

<div class="antwort"><p class="antwort-frage">Was ist eine API-Integration und wann lohnt sie sich?</p>
<p>Eine API-Integration verbindet zwei Programme über ihre Schnittstellen, sodass Daten automatisch übertragen werden, zum Beispiel Rechnungsdaten aus der Buchhaltung in eine Auswertung oder Formularanfragen ins Kundensystem. Sie lohnt sich, wenn dieselben Daten regelmäßig von Hand zwischen Programmen übertragen werden und das viel Zeit kostet oder Fehler verursacht.</p></div>

{{kontakt:ki}}

<h2>Typische Aufgaben</h2>
<ul>
  <li><strong>Formulare und Webshop mit Ihrem Kundensystem verbinden</strong>, damit Anfragen und Bestellungen nicht neu erfasst werden.</li>
  <li><strong>Buchhaltung, Warenwirtschaft und Auswertungen koppeln</strong>, soweit die Programme Exporte oder Schnittstellen bieten.</li>
  <li><strong>Eigene Schnittstellen bereitstellen</strong>, damit Partner oder andere Programme auf Ihre Daten zugreifen können, gesichert und mit Rechten.</li>
  <li><strong>Daten übernehmen und bereinigen</strong>, etwa beim Wechsel eines Systems.</li>
  <li><strong>KI-Dienste anbinden</strong>, zum Beispiel zum Auslesen von Dokumenten oder für Antwortentwürfe, mit Prüfschritt durch Menschen (siehe ${link('/ki-automatisierung/', 'KI-Automatisierung')}).</li>
</ul>

<h2>Wie ich vorgehe</h2>
<ol>
  <li><strong>Machbarkeit klären:</strong> Bietet Ihre Software eine Schnittstelle, einen Export oder einen Import? Gibt es Lizenz- oder Kostenhürden? Das prüfe ich zuerst.</li>
  <li><strong>Datenfluss beschreiben:</strong> Welche Daten gehen wohin, wann und mit welchen Regeln? Was passiert bei Fehlern?</li>
  <li><strong>Umsetzen und testen:</strong> Mit Testdaten, bevor echte Daten fließen.</li>
  <li><strong>Überwachen:</strong> Protokolle und Benachrichtigungen bei Fehlern, damit nichts unbemerkt verloren geht.</li>
</ol>

<h2>Grenzen</h2>
<p>Nicht jede Software hat eine Schnittstelle. Manche Hersteller schließen sie aus oder verlangen Gebühren. Dann gibt es Umwege wie Exportdateien oder regelmäßige Importe, und ich sage ehrlich, wenn der Aufwand den Nutzen nicht rechtfertigt. Mehr zu Kosten und Aufwand: ${link('/softwareentwicklung-kosten/', 'Was kostet individuelle Softwareentwicklung?')}</p>
`,
    faq: [
      ['Was ist der Unterschied zwischen Schnittstelle und Workflow?', 'Eine Schnittstelle verbindet zwei Systeme technisch. Ein Workflow beschreibt den Ablauf, der darauf aufbaut, zum Beispiel „bei neuer Anfrage Kontakt anlegen und Aufgabe erzeugen“. Beides gehört oft zusammen (siehe Prozessautomatisierung).'],
      ['Funktioniert das mit jeder Software?', 'Nein. Es hängt davon ab, ob und wie die Software Daten bereitstellt. Ich prüfe das vor Projektbeginn und sage ehrlich, was möglich ist.'],
      ['Sind meine Daten bei einer Integration sicher?', 'Ich begrenze Zugriffe auf das Nötige, speichere Zugangsdaten nicht im Klartext im Code und protokolliere die Übertragung. Eine absolute Garantie gibt es nicht, aber ein gut gesicherter Ablauf ist deutlich sicherer als manuelles Kopieren per E-Mail.'],
    ],
  },

  // ───────────────────────── Projekte ─────────────────────────
  {
    path: '/projekte/', typ: 'info', stand: D, prio: 0.8, icon: 'werkzeug',
    title: 'Projekte: Software und Webanwendungen aus der Praxis | Technik-Lanz',
    description: 'Ausgewählte Projekte: Verwaltungssoftware, Live-Anwendung für Veranstaltungen und Website mit Redaktionssystem mit Python, Django, React und Node.js.',
    h1: 'Projekte aus der Praxis',
    kurz: 'Projekte', teaser: 'Ausgewählte Softwareprojekte, anonymisiert', crumbs: [{ name: 'Projekte', path: '/projekte/' }],
    weiter: ['/softwareentwicklung/', '/webentwicklung/', '/ki-automatisierung/'],
    inhalt: `
<p class="lead">Hier sehen Sie eine Auswahl umgesetzter Projekte. Die Projekte sind teilweise privat, deshalb nenne ich weder Auftraggeber noch Details. Gern erkläre ich im Gespräch, wie sie aufgebaut sind und was sich daraus für Ihr Vorhaben lernen lässt.</p>

<div class="projekte projekte-seite">
  <article class="projekt">
    <div class="projekt-mock m0" aria-hidden="true"><span></span><span></span><span></span><i></i><i></i><i></i></div>
    <p class="projekt-art">Verwaltung</p>
    <h3>Verwaltungssoftware für eine Gemeinde</h3>
    <p><strong>Aufgabe:</strong> Mitglieder, Gruppen, Aufgaben und Termine lagen in verschiedenen Listen. Gebraucht wurde eine zentrale Stelle mit unterschiedlichen Rechten für verschiedene Personen.</p>
    <p><strong>Lösung:</strong> Eine Webanwendung mit Benutzerrollen, Aufgaben- und Fristenübersicht sowie Auswertungen.</p>
    <ul class="tags"><li>Python</li><li>Django</li><li>React</li><li>PostgreSQL</li></ul>
    <p class="projekt-nutzen"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>Daten an einer Stelle, weniger Doppelpflege, klare Zuständigkeiten.</p>
  </article>
  <article class="projekt">
    <div class="projekt-mock m1" aria-hidden="true"><span></span><span></span><span></span><i></i><i></i><i></i></div>
    <p class="projekt-art">Live-Anwendung</p>
    <h3>Browserbasierte Präsentationssoftware für Veranstaltungen</h3>
    <p><strong>Aufgabe:</strong> Texte und Lieder sollten schnell und fehlerfrei auf Beamer und Bildschirme kommen, ohne dass an jedem Rechner ein Spezialprogramm laufen muss.</p>
    <p><strong>Lösung:</strong> Eine Webanwendung, die vom Smartphone oder Laptop bedient wird und mehrere Räume gleichzeitig steuern kann, mit eigener Datenbank für Inhalte.</p>
    <ul class="tags"><li>Node.js</li><li>React</li><li>SQLite</li></ul>
    <p class="projekt-nutzen"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>Einfache Bedienung, jeder Raum steuerbar, keine Installation nötig.</p>
  </article>
  <article class="projekt">
    <div class="projekt-mock m2" aria-hidden="true"><span></span><span></span><span></span><i></i><i></i><i></i></div>
    <p class="projekt-art">Website + CMS</p>
    <h3>Website mit eigenem Redaktionssystem</h3>
    <p><strong>Aufgabe:</strong> Ein Team sollte Inhalte einer Website selbst pflegen, ohne Abhängigkeit von einem Fremdsystem, und Anfragen zuverlässig per E-Mail erhalten.</p>
    <p><strong>Lösung:</strong> Eine schnelle React-Website mit Django-Redaktionsbereich für mehrere Zugänge, Änderungsprotokoll und serverseitig geprüftem Kontaktformular.</p>
    <ul class="tags"><li>React</li><li>Django</li><li>SMTP</li></ul>
    <p class="projekt-nutzen"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>Das Team pflegt Inhalte selbst, nachvollziehbar und unabhängig.</p>
  </article>
</div>
<p class="klein">Die Darstellungen sind schematische Symbole, keine Bildschirmfotos. Beschreibungen bewusst allgemein gehalten.</p>

<h2>Was Sie daraus mitnehmen</h2>
<ul>
  <li>Ich arbeite mit Technik, die in der Praxis läuft und gepflegt wird, nicht mit Prototypen.</li>
  <li>Ich baue Anwendungen für sehr unterschiedliche Aufgaben: Verwaltung, Live-Betrieb und Web-Auftritt.</li>
  <li>Datenschutz, Rollen und Rechte sind von Anfang an Teil der Planung.</li>
</ul>
<p>Haben Sie ein ähnliches Vorhaben? Mehr zum Vorgehen finden Sie unter ${link('/softwareentwicklung/', 'Softwareentwicklung')} und ${link('/webentwicklung/', 'Webentwicklung')}.</p>
{{kontakt:ki}}
`,
  },

  // ───────────────────────── Live-Beispiele ─────────────────────────
  {
    path: '/beispiele-ausprobieren/', typ: 'info', stand: D, prio: 0.8, icon: 'automatik',
    title: 'Automatisierung ausprobieren: interaktive Beispiele | Technik-Lanz',
    description: 'Interaktive Beispiele zum Ausprobieren: Anfragen sortieren, Rechnungsdaten auslesen und den Aufwand von Handarbeit rechnen, direkt im Browser, ohne Speicherung.',
    h1: 'Automatisierung ausprobieren: kleine Beispiele im Browser',
    kurz: 'Beispiele ausprobieren', teaser: 'Interaktive Demos ohne Speicherung', crumbs: [{ name: 'KI & Automatisierung', path: '/ki-automatisierung/' }, { name: 'Beispiele ausprobieren', path: '/beispiele-ausprobieren/' }],
    weiter: ['/ki-automatisierung-beispiele/', '/prozessautomatisierung/', '/softwareentwicklung/'],
    inhalt: `
<p class="lead">Wie sieht Automatisierung konkret aus? Drei kleine Beispiele zum Ausprobieren: eine Anfrage wird sortiert, Rechnungsdaten werden ausgelesen, und ein Rechner zeigt, was Handarbeit im Jahr kostet. Alles läuft nur in Ihrem Browser.</p>
{{demos}}
<h2>Was dahintersteckt</h2>
<p>Die Beispiele arbeiten mit einfachen Regeln, damit Sie das Prinzip sehen: Text lesen, Informationen erkennen, einordnen, Entwurf vorbereiten, Unsicheres markieren. In einem echten Projekt kommt je nach Aufgabe ein KI-Modell dazu, und der Ablauf wird mit Ihren Programmen verbunden (siehe ${link('/prozessautomatisierung/', 'Prozessautomatisierung')} und ${link('/schnittstellen-api-integration/', 'Schnittstellen')}). Entscheidend bleibt, dass ein Mensch freigibt, was zählt.</p>
<p>Weitere Beispiele aus dem Alltag finden Sie unter ${link('/ki-automatisierung-beispiele/', '12 Beispiele für Automatisierung im Betrieb')}. Wenn Sie wissen möchten, was davon für Ihren Betrieb passt: ${link('/kontakt/', 'Erstgespräch vereinbaren')}.</p>
{{kontakt:ki}}
`,
    faq: [
      ['Werden meine Eingaben gespeichert oder gesendet?', 'Nein. Die Beispiele laufen vollständig in Ihrem Browser. Es gibt keine Übertragung an einen Server, keine Cookies und keine Speicherung im Browser. Beim Neuladen der Seite sind die Eingaben weg.'],
      ['Ist das echte KI?', 'Nein, die Beispiele nutzen einfache Regeln und zeigen nur das Prinzip. Ein echter Ablauf kann ein KI-Modell einbinden und wird auf Ihre Daten und Programme zugeschnitten.'],
      ['Kann ich echte Kundendaten eingeben?', 'Bitte nicht. Verwenden Sie Beispieltexte. Auch wenn nichts gesendet wird, gehören echte personenbezogene Daten nicht in Demos.'],
    ],
  },
]
