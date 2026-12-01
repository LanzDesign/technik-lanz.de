// Inhalte von technik-lanz.de. Alle Texte selbst geschrieben – nichts aus Vergleichsrechnern oder von Vergleichsportalen übernehmen.
// Platzhalter: {{rechner:dsl}}  {{stoerer:dsl|Text}}  {{link:dsl|Linktext}}
// Unbelegte Fakten: als <!-- TODO ... --> markieren, nicht sichtbar behaupten.

export const SITE = 'https://technik-lanz.de'
export const STAND = '2026-12-01'
export const BETRIEB = {
  name: 'Technik-Lanz', inhaber: 'Daniel Lanz', ort: 'Offenburg',
  strasse: 'Vogelbeerweg 5', plzOrt: '77656 Offenburg', telefon: '+49 174 263 8614', email: 'info@technik-lanz.de',
}
export const WEBGUARD = 'https://webguard-pro.de'

export type Crumb = { name: string; path: string }
export type Seite = {
  path: string
  typ: 'start' | 'hub' | 'artikel' | 'recht'
  title: string
  description: string
  h1: string
  kurz?: string
  teaser?: string
  crumbs: Crumb[]
  stand: string
  prio?: number
  inhalt: string
  faq?: [string, string][]
  weiter?: string[]
}

const R: Crumb = { name: 'Ratgeber', path: '/ratgeber/' }
const O: Crumb = { name: 'Region Ortenau', path: '/ratgeber/ortenau/' }

export const seiten: Seite[] = [
  // ───────────────────────── Hub ─────────────────────────
  {
    path: "/ratgeber/", typ: "hub", stand: STAND, prio: 0.8,
    title: "Ratgeber Internet & Mobilfunk – vom IT-Betrieb aus Offenburg",
    description: "Glasfaser, DSL und Handytarife verständlich erklärt: Ratgeber von Technik-Lanz aus Offenburg mit Tipps aus der Praxis und Infos zum Breitbandausbau in der Ortenau.",
    h1: "Ratgeber: Internet & Mobilfunk",
    kurz: "Ratgeber", crumbs: [R],
    inhalt: `
<p class="lead">Ich bin IT-Dienstleister in Offenburg und richte täglich Router, WLAN-Netze und Telefonanlagen ein. Dabei bekomme ich immer wieder dieselben Fragen gestellt: Lohnt sich Glasfaser? Reicht DSL noch? Welcher Handytarif passt? Die Antworten habe ich hier gesammelt – so, wie ich sie auch meinen Kunden gebe.</p>

<h2>Themen</h2>
<div class="karten">
  <a class="karte" href="/ratgeber/glasfaser/"><strong>Glasfaser</strong><span>FTTH, Hausanschluss, Kosten und worauf es beim Tarif ankommt</span></a>
  <a class="karte" href="/ratgeber/dsl/"><strong>DSL & Kabel</strong><span>VDSL, Vectoring, Kabelinternet – Unterschiede und Wechsel</span></a>
  <a class="karte" href="/ratgeber/mobilfunk/"><strong>Mobilfunk</strong><span>SIM-only, Laufzeiten, Netze und Datenvolumen</span></a>
  <a class="karte" href="/ratgeber/internetgeschwindigkeit-messen/"><strong>Geschwindigkeit messen</strong><span>Richtig messen und Rechte bei zu langsamem Internet</span></a>
  <a class="karte" href="/ratgeber/ortenau/"><strong>Region Ortenau</strong><span>Breitband- und Glasfaserausbau in Offenburg und Umgebung</span></a>
</div>

<h2 id="werbung">Wie sich dieser Ratgeber finanziert</h2>
<p>Auf einigen Seiten binde ich Vergleichsrechner und Links des Vergleichsportals CHECK24 ein. Schließen Sie darüber einen Vertrag ab, erhalte ich eine Provision. Die Rechner werden von der TARIFCHECK24 GmbH bereitgestellt und erst geladen, wenn Sie das ausdrücklich möchten. Für Sie ändert sich am Preis nichts.</p>
<p>Wichtig ist mir: Die Texte schreibe ich selbst, auf Grundlage meiner Arbeit als IT-Dienstleister. Ein Tarifvergleich ersetzt allerdings nicht die Prüfung vor Ort – ob an Ihrer Adresse Glasfaser liegt und welche Geschwindigkeit wirklich ankommt, zeigt erst die Verfügbarkeitsprüfung des jeweiligen Anbieters.</p>
`,
  },

  // ───────────────────────── Glasfaser ─────────────────────────
  {
    path: "/ratgeber/glasfaser/", typ: "artikel", stand: STAND, prio: 0.9,
    title: "Glasfaser-Tarife vergleichen: FTTH, Hausanschluss & Kosten erklärt",
    description: "Glasfaser verständlich erklärt: Unterschied FTTH, FTTB und FTTC, Ablauf des Hausanschlusses, typische Kosten, Vertragsfallen – plus Tarifvergleich.",
    h1: "Glasfaser: Anschluss, Tarife und worauf Sie achten sollten",
    kurz: "Glasfaser", teaser: "FTTH, Hausanschluss, Kosten, Tarifwahl", crumbs: [R, { name: "Glasfaser", path: "/ratgeber/glasfaser/" }],
    weiter: ["/ratgeber/dsl/", "/ratgeber/ortenau/", "/ratgeber/internetgeschwindigkeit-messen/"],
    inhalt: `
<p class="lead">Glasfaser ist die einzige Anschlusstechnik, die auch in zehn Jahren noch genug Reserven hat. Trotzdem ist „Glasfaser“ nicht gleich Glasfaser – und nicht jeder Tarif mit dem Wort im Namen bringt die Faser bis in Ihre Wohnung.</p>

<h2>FTTH, FTTB, FTTC – was steckt dahinter?</h2>
<div class="tab-wrap"><table>
<tr><th>Abkürzung</th><th>Wo endet die Glasfaser?</th><th>Was heißt das für Sie?</th></tr>
<tr><td><strong>FTTH</strong> (Fiber to the Home)</td><td>In der Wohnung</td><td>Echte Glasfaser bis zum Anschluss. Hohe Bandbreiten auch im Upload, kaum Schwankungen.</td></tr>
<tr><td><strong>FTTB</strong> (Fiber to the Building)</td><td>Im Keller des Gebäudes</td><td>Im Haus geht es über vorhandene Kupfer- oder Koaxleitungen weiter. Meist sehr gut, aber abhängig von der Hausverkabelung.</td></tr>
<tr><td><strong>FTTC</strong> (Fiber to the Curb)</td><td>Im grauen Verteilerkasten an der Straße</td><td>Das ist klassisches VDSL bzw. Vectoring. Die letzten Meter laufen über Kupfer – je länger, desto langsamer.</td></tr>
</table></div>
<p>Wenn ein Anbieter von „Glasfaser-Technologie“ spricht, lohnt sich deshalb der Blick ins Kleingedruckte: Nur bei FTTH und FTTB bekommen Sie die Vorteile wirklich.</p>

<h2>Warum Glasfaser – auch wenn DSL heute noch reicht</h2>
<ul>
  <li><strong>Upload:</strong> Videokonferenzen, Cloud-Backups und das Hochladen großer Dateien profitieren am meisten. Bei DSL ist der Upload oft nur ein Bruchteil des Downloads.</li>
  <li><strong>Stabilität:</strong> Die Leistung hängt nicht von der Entfernung zum Verteilerkasten ab.</li>
  <li><strong>Immobilienwert:</strong> Ein vorhandener FTTH-Anschluss ist für Käufer und Mieter zunehmend ein Kriterium.</li>
  <li><strong>Zukunft:</strong> Die Kupfernetze sollen langfristig abgeschaltet werden. Wer jetzt einen Hausanschluss bekommt, ist vorbereitet.</li>
</ul>

{{stoerer:dsl|Glasfaser schon verfügbar? Im Tarifvergleich sehen Sie nach Eingabe Ihrer Adresse, welche Tarife angeboten werden.}}

<h2>So läuft ein Glasfaser-Hausanschluss ab</h2>
<ol>
  <li><strong>Verfügbarkeit prüfen:</strong> Über die Adressprüfung der Anbieter oder der Kommune sehen Sie, ob Ihr Gebäude im Ausbaugebiet liegt.</li>
  <li><strong>Vorvermarktung:</strong> Viele Anbieter bauen erst, wenn sich genug Haushalte verbindlich anmelden. In dieser Phase ist der Hausanschluss häufig kostenlos oder günstiger.</li>
  <li><strong>Grundstückseigentümer zustimmen lassen:</strong> Für die Verlegung bis ins Haus braucht der Anbieter die Erlaubnis des Eigentümers (Gestattung). Als Mieter klären Sie das mit der Vermietung.</li>
  <li><strong>Tiefbau und Hauseinführung:</strong> Die Leitung wird vom Gehweg bis in den Keller geführt, oft per Erdrakete ohne offenen Graben im Garten.</li>
  <li><strong>Installation in der Wohnung:</strong> Es wird ein Glasfaser-Abschlusspunkt gesetzt und – je nach Anbieter – ein Glasfaser-Modem (ONT). Dahinter hängt Ihr Router.</li>
  <li><strong>Freischaltung:</strong> Erst dann läuft Ihr Tarif. Planen Sie die Kündigung des alten Anschlusses entsprechend.</li>
</ol>

<div class="box"><h3>Praxistipp aus der Installation</h3>
<p>Der Abschlusspunkt landet meist dort, wo die Leitung ins Haus kommt – oft im Keller oder Hauswirtschaftsraum. Damit das WLAN im ganzen Haus funktioniert, sollte vorher geplant werden, wie das Signal in die Wohnräume kommt: per LAN-Kabel, Mesh-System oder Powerline. Diese Frage wird bei der Bestellung fast nie gestellt und sorgt hinterher für die meisten Beschwerden.</p></div>

<h2>Worauf Sie beim Glasfaser-Tarif achten sollten</h2>
<ul>
  <li><strong>Geschwindigkeit realistisch wählen:</strong> Für einen Haushalt mit Streaming und Homeoffice reichen oft 250 bis 500 Mbit/s. Gigabit lohnt sich vor allem bei vielen Nutzern oder großen Uploads.</li>
  <li><strong>Upload vergleichen:</strong> Er unterscheidet sich zwischen Tarifen stärker als der Download.</li>
  <li><strong>Laufzeit und Kosten nach der Aktionsphase:</strong> Viele Angebote sind in den ersten Monaten günstiger. Rechnen Sie die Gesamtkosten über die Mindestlaufzeit.</li>
  <li><strong>Router:</strong> Sie dürfen ein eigenes Gerät verwenden (Routerfreiheit). Achten Sie darauf, dass es Glasfaser unterstützt oder hinter dem ONT betrieben werden kann.</li>
  <li><strong>Telefonie und Rufnummer:</strong> Die Mitnahme der Festnetznummer sollte im Auftrag ausdrücklich angegeben werden.</li>
</ul>

{{rechner:dsl}}

<h2>Was passiert mit meinem alten Vertrag?</h2>
<p>Nach Ablauf der Mindestlaufzeit können Internetverträge monatlich gekündigt werden. Ziehen Sie um und der bisherige Anbieter kann am neuen Wohnort nicht liefern, haben Sie ein Sonderkündigungsrecht. Sprechen Sie Kündigung und Freischaltung des neuen Anschlusses aufeinander ab, damit Sie nicht ohne Internet dastehen.</p>
<p>Wie es um den Glasfaserausbau in Offenburg und der übrigen Ortenau steht, habe ich im <a href="/ratgeber/ortenau/">Ratgeber zur Region Ortenau</a> zusammengefasst.</p>
`,
    faq: [
      ["Was kostet ein Glasfaser-Hausanschluss?", "Das hängt vom Anbieter und vom Zeitpunkt ab. In der Vorvermarktung ist der Hausanschluss oft kostenlos, wenn gleichzeitig ein Tarif gebucht wird. Wer später nachzieht, muss mit deutlich höheren Kosten rechnen."],
      ["Brauche ich für Glasfaser einen neuen Router?", "Nicht unbedingt. Viele Anbieter stellen ein Glasfaser-Modem (ONT), an das sich ein vorhandener Router per LAN anschließen lässt. Ein Router mit integriertem Glasfaseranschluss spart ein Gerät."],
      ["Kann ich als Mieter Glasfaser bekommen?", "Ja, aber für den Hausanschluss muss der Eigentümer zustimmen. Sprechen Sie Ihre Vermietung an – für Eigentümer ist der Anschluss meist eine Wertsteigerung."],
      ["Ist Glasfaser immer schneller als DSL?", "Bei FTTH und FTTB in aller Regel ja, vor allem im Upload. Ein FTTC-Anschluss ist dagegen technisch VDSL und verhält sich auch so."],
    ],
  },

  // ───────────────────────── DSL ─────────────────────────
  {
    path: "/ratgeber/dsl/", typ: "artikel", stand: STAND, prio: 0.8,
    title: "DSL und Kabel-Internet vergleichen: VDSL, Vectoring & Anbieterwechsel",
    description: "DSL, VDSL, Vectoring oder Kabel? Was die Techniken leisten, welche Geschwindigkeit Sie brauchen und wie der Anbieterwechsel ohne Ausfall klappt.",
    h1: "DSL und Kabel: welche Technik, welche Geschwindigkeit?",
    kurz: "DSL & Kabel", teaser: "VDSL, Vectoring, Kabel, Wechsel", crumbs: [R, { name: "DSL & Kabel", path: "/ratgeber/dsl/" }],
    weiter: ["/ratgeber/glasfaser/", "/ratgeber/internetgeschwindigkeit-messen/", "/ratgeber/mobilfunk/"],
    inhalt: `
<p class="lead">In vielen Haushalten läuft das Internet noch über die Telefonleitung oder das TV-Kabel. Das ist kein Problem, solange die Leistung stimmt. Hier erfahren Sie, was die Techniken unterscheidet und wie Sie den passenden Tarif finden.</p>

<h2>Die Techniken im Überblick</h2>
<div class="tab-wrap"><table>
<tr><th>Technik</th><th>Leitung</th><th>Typische Bandbreite</th><th>Besonderheit</th></tr>
<tr><td>ADSL</td><td>Telefonleitung</td><td>bis 16 Mbit/s</td><td>Veraltet, wird zunehmend abgelöst</td></tr>
<tr><td>VDSL</td><td>Telefonleitung, Glasfaser bis zum Verteiler</td><td>bis 50 Mbit/s</td><td>Leistung sinkt mit der Leitungslänge</td></tr>
<tr><td>Vectoring / Supervectoring</td><td>wie VDSL</td><td>bis 100 bzw. 250 Mbit/s</td><td>Nur nahe am Verteilerkasten voll nutzbar</td></tr>
<tr><td>Kabel (DOCSIS)</td><td>TV-Koaxialkabel</td><td>bis 1.000 Mbit/s</td><td>Bandbreite wird im Straßenzug geteilt, abends teils Einbrüche</td></tr>
</table></div>
<p>Welche Werte an Ihrer Adresse wirklich möglich sind, zeigt erst die Verfügbarkeitsprüfung. Bei DSL entscheidet die Entfernung zum Verteilerkasten, bei Kabel die Auslastung im Wohngebiet.</p>

<h2>Wie viel Geschwindigkeit brauchen Sie?</h2>
<ul>
  <li><strong>1–2 Personen, Surfen und Streaming:</strong> 50 Mbit/s reichen in der Regel.</li>
  <li><strong>Familie, mehrere Streams gleichzeitig:</strong> 100 bis 250 Mbit/s.</li>
  <li><strong>Homeoffice mit Videokonferenzen:</strong> Achten Sie vor allem auf den Upload – mindestens 10 Mbit/s, besser mehr.</li>
  <li><strong>Gaming:</strong> Wichtiger als die Bandbreite ist eine niedrige Latenz (Ping). Kabel und Glasfaser sind hier meist im Vorteil.</li>
</ul>
<p>Mein Rat aus der Praxis: Viele Probleme, die wie „zu langsames Internet“ aussehen, sind eigentlich schwaches WLAN. Bevor Sie einen teureren Tarif buchen, lohnt sich eine <a href="/ratgeber/internetgeschwindigkeit-messen/">Messung per LAN-Kabel</a>.</p>

{{stoerer:dsl|Sie zahlen für 250 Mbit/s, nutzen aber nur einen Bruchteil? Ein Vergleich zeigt, ob es an Ihrer Adresse günstiger oder schneller geht.}}

<h2>DSL oder Kabel – was ist besser?</h2>
<p>Kabel bietet die höheren Spitzenwerte, ist aber ein geteiltes Medium: Nutzen viele Nachbarn gleichzeitig das Netz, kann die Leistung abends sinken. DSL ist stabiler, kommt aber nur nahe am Verteiler auf hohe Werte. Liegt bei Ihnen bereits Glasfaser bis ins Haus, ist das beiden überlegen – mehr dazu im <a href="/ratgeber/glasfaser/">Glasfaser-Ratgeber</a>.</p>

<h2>Anbieterwechsel ohne Ausfall</h2>
<ol>
  <li><strong>Nicht selbst kündigen:</strong> Beauftragen Sie den neuen Anbieter mit dem Wechsel. Er kündigt beim alten Anbieter und stimmt den Termin ab.</li>
  <li><strong>Rufnummer mitnehmen:</strong> Geben Sie die Portierung im Auftrag an.</li>
  <li><strong>Ausfallzeit:</strong> Gesetzlich darf die Unterbrechung beim Anbieterwechsel höchstens einen Arbeitstag dauern. Klappt es nicht, stehen Ihnen Entschädigungen zu.</li>
  <li><strong>Router vorbereiten:</strong> Zugangsdaten des neuen Anbieters bereithalten, damit der Anschluss am Umstellungstag sofort läuft.</li>
</ol>

{{rechner:dsl}}
`,
    faq: [
      ["Kann ich meinen DSL-Vertrag einfach kündigen?", "Nach Ablauf der Mindestlaufzeit ist eine Kündigung mit einer Frist von einem Monat möglich. Beim Wechsel ist es aber besser, den neuen Anbieter kündigen zu lassen, damit es keine Lücke gibt."],
      ["Warum kommt nicht die gebuchte Geschwindigkeit an?", "Bei DSL spielt die Leitungslänge die größte Rolle, bei Kabel die Auslastung. Messen Sie zuerst per LAN-Kabel. Liegt der Wert dauerhaft deutlich unter dem Vertrag, haben Sie Rechte gegenüber dem Anbieter."],
      ["Brauche ich noch einen Telefonanschluss?", "Nein, Telefonie läuft heute über das Internet (VoIP). Ihr Router stellt den Anschluss für das Telefon bereit."],
    ],
  },

  // ───────────────────────── Mobilfunk ─────────────────────────
  {
    path: "/ratgeber/mobilfunk/", typ: "artikel", stand: STAND, prio: 0.8,
    title: "Handytarife vergleichen: SIM-only, Laufzeit & Netz richtig wählen",
    description: "SIM-only oder mit Handy, 24 Monate oder monatlich kündbar, welches Netz? So finden Sie den passenden Handytarif – inklusive Tipps für die Grenzregion Ortenau.",
    h1: "Handytarif finden: SIM-only, Laufzeit und Netz",
    kurz: "Mobilfunk", teaser: "SIM-only, Laufzeiten, Netze", crumbs: [R, { name: "Mobilfunk", path: "/ratgeber/mobilfunk/" }],
    weiter: ["/ratgeber/glasfaser/", "/ratgeber/dsl/", "/ratgeber/ortenau/"],
    inhalt: `
<p class="lead">Bei Handytarifen zahlen viele Menschen jahrelang zu viel – weil der Vertrag einfach weiterläuft oder das Datenvolumen nie zum Nutzungsverhalten gepasst hat. Mit drei Fragen finden Sie den passenden Tarif.</p>

<h2>1. SIM-only oder mit neuem Handy?</h2>
<p>Ein Vertrag mit Smartphone wirkt bequem, ist aber meist ein Ratenkauf. Rechnen Sie nach: Gesamtkosten über die Laufzeit minus dem Gerätepreis im freien Handel ergibt, was Sie tatsächlich für den Tarif bezahlen. Wer sein Handy separat kauft oder weiter nutzt, fährt mit einem <strong>SIM-only-Tarif</strong> fast immer günstiger.</p>

<h2>2. Lange Laufzeit oder monatlich kündbar?</h2>
<p>Tarife mit 24 Monaten Laufzeit sind oft etwas günstiger. Monatlich kündbare Tarife geben Ihnen dafür die Freiheit, bei einem besseren Angebot sofort zu wechseln. Nach Ablauf der Mindestlaufzeit können alle Verträge monatlich gekündigt werden – eine automatische Verlängerung um ein ganzes Jahr gibt es nicht mehr.</p>

<h2>3. Welches Netz und wie viel Datenvolumen?</h2>
<p>In Deutschland gibt es die Netze der Telekom, von Vodafone und von O2 (Telefónica); 1&amp;1 baut ein eigenes Netz auf. Viele günstige Anbieter nutzen eines dieser Netze. Entscheidend ist, welches Netz <strong>dort</strong> gut funktioniert, wo Sie sich aufhalten – zu Hause, im Büro und auf dem Arbeitsweg. Die Netzabdeckungskarten der Netzbetreiber zeigen das nur grob; Ihre Erfahrung und die von Kollegen sind oft aussagekräftiger.</p>
<ul>
  <li><strong>Unter 5 GB:</strong> WhatsApp, Mails, gelegentliches Surfen, viel WLAN.</li>
  <li><strong>10–30 GB:</strong> Musik-Streaming, Navigation, Social Media unterwegs.</li>
  <li><strong>50 GB und mehr:</strong> Video unterwegs, Hotspot fürs Notebook.</li>
</ul>
<p>Tipp: In den Einstellungen Ihres Smartphones sehen Sie den Datenverbrauch der letzten Monate. Das ist die beste Grundlage für die Auswahl.</p>

{{stoerer:mobilfunk|Ihr Handyvertrag ist älter als zwei Jahre? Dann lohnt sich ein Vergleich fast immer – Ihre Rufnummer können Sie mitnehmen.}}

<h2>Besonderheit Grenzregion: Frankreich und Schweiz</h2>
<p>In der Ortenau ist Frankreich nur einen Katzensprung entfernt. Innerhalb der EU telefonieren und surfen Sie zu Inlandskonditionen („Roam like at home“), ein Abstecher nach Straßburg ist also unproblematisch. Anders sieht es in der <strong>Schweiz</strong> aus: Sie gehört nicht zur EU, und viele Tarife berechnen dort hohe Roaming-Gebühren. Wer regelmäßig Richtung Basel fährt, sollte darauf achten, ob die Schweiz im Tarif enthalten ist.</p>
<p>Nahe der Grenze kann sich das Handy außerdem gelegentlich ins französische Netz einbuchen. Innerhalb der EU kostet das in der Regel nichts extra – prüfen Sie aber die Netzwahl, wenn Sie Verbindungsprobleme haben.</p>

{{rechner:mobilfunk}}

<h2>Rufnummer mitnehmen</h2>
<p>Ihre Rufnummer können Sie jederzeit zum neuen Anbieter mitnehmen, auch während der Laufzeit des alten Vertrags. Der neue Anbieter erledigt das für Sie; Sie müssen nur die Daten des bisherigen Vertrags angeben. Der alte Vertrag läuft dann ohne Nummer bis zum Ende weiter.</p>
`,
    faq: [
      ["Was ist eine eSIM?", "Eine fest im Gerät eingebaute SIM, die per QR-Code aktiviert wird. Sie funktioniert wie eine normale SIM-Karte. Fast alle aktuellen Smartphones unterstützen sie."],
      ["Lohnt sich 5G?", "In vielen Städten ja, vor allem bei hoher Auslastung. Ein 5G-fähiges Gerät und ein Tarif mit 5G-Zugang sind heute Standard – auf dem Land entscheidet weiterhin die Netzabdeckung."],
      ["Kann ich meinen Vertrag vorzeitig kündigen?", "Während der Mindestlaufzeit in der Regel nicht. Ihre Rufnummer können Sie aber jederzeit mitnehmen."],
    ],
  },

  // ───────────────────────── Speedtest ─────────────────────────
  {
    path: "/ratgeber/internetgeschwindigkeit-messen/", typ: "artikel", stand: STAND,
    title: "Internetgeschwindigkeit richtig messen – und was tun, wenn es zu langsam ist",
    description: "So messen Sie Ihre Internetgeschwindigkeit korrekt, erkennen WLAN-Probleme und nutzen Ihre Rechte bei zu langsamem Internet – erklärt vom IT-Dienstleister.",
    h1: "Internetgeschwindigkeit richtig messen",
    kurz: "Geschwindigkeit messen", teaser: "Richtig messen, Rechte nutzen", crumbs: [R, { name: "Geschwindigkeit messen", path: "/ratgeber/internetgeschwindigkeit-messen/" }],
    weiter: ["/ratgeber/dsl/", "/ratgeber/glasfaser/"],
    inhalt: `
<p class="lead">„Das Internet ist so langsam“ ist der Satz, den ich als IT-Dienstleister am häufigsten höre. In mehr als der Hälfte der Fälle liegt es nicht am Anschluss, sondern am WLAN oder an einem alten Gerät. So finden Sie heraus, woran es wirklich liegt.</p>

<h2>Schritt 1: Richtig messen</h2>
<ol>
  <li><strong>Per LAN-Kabel messen:</strong> Schließen Sie einen Computer direkt an den Router an. Nur so messen Sie den Anschluss und nicht das WLAN.</li>
  <li><strong>Andere Geräte pausieren:</strong> Streaming, Updates oder Cloud-Backups im Hintergrund verfälschen das Ergebnis.</li>
  <li><strong>Mehrmals und zu verschiedenen Zeiten messen:</strong> Besonders bei Kabelanschlüssen schwankt die Leistung abends.</li>
  <li><strong>Seriöses Messwerkzeug nutzen:</strong> Die Breitbandmessung der Bundesnetzagentur (breitbandmessung.de) ist die offizielle Grundlage, wenn Sie Ansprüche gegenüber dem Anbieter geltend machen wollen.</li>
</ol>

<h2>Schritt 2: Ergebnis einordnen</h2>
<div class="tab-wrap"><table>
<tr><th>Ergebnis</th><th>Wahrscheinliche Ursache</th><th>Was hilft</th></tr>
<tr><td>Per Kabel schnell, per WLAN langsam</td><td>WLAN-Reichweite, Störungen, alte Geräte</td><td>Router zentral platzieren, Mesh-System oder Access Points, 5-GHz-Band nutzen</td></tr>
<tr><td>Auch per Kabel deutlich zu langsam</td><td>Anschluss, Leitung oder Router</td><td>Router neu starten, Firmware aktualisieren, Störung beim Anbieter melden</td></tr>
<tr><td>Dauerhaft unter dem Vertragswert</td><td>Leitung schafft den Tarif nicht</td><td>Offizielle Messung durchführen, Minderung oder Sonderkündigung prüfen</td></tr>
</table></div>

<h2>Schritt 3: Ihre Rechte bei zu langsamem Internet</h2>
<p>Weicht die Geschwindigkeit erheblich, regelmäßig oder dauerhaft vom Vertrag ab, dürfen Sie seit der Reform des Telekommunikationsgesetzes das Entgelt mindern oder den Vertrag außerordentlich kündigen. Als Nachweis dient ein Messprotokoll der Desktop-App der Bundesnetzagentur. Das genaue Vorgehen (Anzahl und Verteilung der Messungen) gibt die App vor – halten Sie sich daran, sonst wird die Messung nicht anerkannt.</p>

{{stoerer:dsl|Ihre Leitung schafft dauerhaft nicht, was Sie bezahlen? Prüfen Sie, welche Tarife an Ihrer Adresse realistisch verfügbar sind.}}

<h2>Wenn das WLAN der Engpass ist</h2>
<ul>
  <li>Router nicht in den Schrank oder hinter den Fernseher stellen.</li>
  <li>In mehrstöckigen Häusern ein Mesh-System oder per LAN angebundene Access Points nutzen – das ist fast immer besser als Repeater.</li>
  <li>Alte Geräte mit WLAN-Standard 802.11n bremsen das Netz; aktuelle Geräte nutzen Wi-Fi 6 oder neuer.</li>
  <li>Bei Störungen durch Nachbarnetze den Kanal wechseln oder das 5-GHz-Band bevorzugen.</li>
</ul>
<p>Wenn Sie in Offenburg oder der Ortenau wohnen und das WLAN einfach nicht in den Griff bekommen: Das ist genau die Art von Problem, die ich vor Ort löse.</p>
`,
    faq: [
      ["Welche Werte sind beim Speedtest normal?", "Per LAN-Kabel sollten Sie regelmäßig nah an die vertraglich zugesicherte Geschwindigkeit kommen. Per WLAN sind deutlich niedrigere Werte normal, vor allem durch Wände hindurch."],
      ["Bringt ein Router-Neustart etwas?", "Oft ja. Er behebt hängende Verbindungen und lädt die Leitungsparameter neu. Dauerhafte Probleme löst er aber nicht."],
    ],
  },

  // ───────────────────────── Region Ortenau ─────────────────────────
  {
    path: "/ratgeber/ortenau/", typ: "hub", stand: STAND, prio: 0.8,
    title: "Glasfaser und Breitband in der Ortenau: Stand, Anbieter, Ortsinfos",
    description: "Wie der Glasfaserausbau im Ortenaukreis organisiert ist, welche Anbieter ausbauen und wie Sie die Verfügbarkeit an Ihrer Adresse prüfen – mit Ortsseiten.",
    h1: "Breitband und Glasfaser in der Ortenau",
    kurz: "Region Ortenau", teaser: "Breitbandausbau im Ortenaukreis", crumbs: [R, O],
    weiter: ["/ratgeber/glasfaser/", "/ratgeber/mobilfunk/"],
    inhalt: `
<p class="lead">Der Ortenaukreis ist einer der flächengrößten Landkreise in Baden-Württemberg – mit dichten Städten in der Rheinebene und weit verzweigten Schwarzwaldtälern. Entsprechend unterschiedlich ist die Internetversorgung. Als IT-Dienstleister aus Offenburg sehe ich das jeden Tag: Zwischen zwei Nachbarorten können Welten liegen.</p>

<h2>Wie der Ausbau organisiert ist</h2>
<p>Für den geförderten Ausbau haben die Kommunen die <strong>Breitband Ortenau GmbH &amp; Co. KG</strong> gegründet. Sie übernimmt für die beteiligten Städte und Gemeinden die Rolle der Infrastrukturträgerin, baut also das Netz dort, wo sich ein Ausbau für private Unternehmen allein nicht rechnet. Den Betrieb und die Vermarktung der Internetanschlüsse im geförderten Landkreisnetz übernimmt Vodafone als Partner.</p>
<p>Parallel bauen Telekommunikationsunternehmen <strong>eigenwirtschaftlich</strong> aus, also auf eigene Rechnung. In der Ortenau sind dabei unter anderem die Telekom, Deutsche Glasfaser und UGG („Unsere Grüne Glasfaser“) aktiv. Die Telekom hat angekündigt, langfristig mehr als 87.000 Haushalte und Unternehmen im Ortenaukreis mit Glasfaser zu versorgen.</p>
<p>Für Sie heißt das: Welcher Anbieter an Ihrer Adresse Glasfaser legt, hängt davon ab, ob Ihr Gebiet gefördert oder eigenwirtschaftlich ausgebaut wird. Manchmal sind es in einem Ort sogar verschiedene Anbieter für verschiedene Straßenzüge.</p>
<!-- TODO: Aktuelle Zahlen (Anzahl Kommunen gefördert/eigenwirtschaftlich, Ausbaustand) von breitband-ortenau.de übernehmen und mit Datum angeben. -->

<h2>Verfügbarkeit an Ihrer Adresse prüfen</h2>
<ol>
  <li><strong>Gemeinde fragen:</strong> Die meisten Städte und Gemeinden informieren auf ihrer Website über den Ausbaustand, oft mit Karten und Ansprechpartnern.</li>
  <li><strong>Anbieter-Adressprüfung:</strong> Telekom, Vodafone, Deutsche Glasfaser und UGG bieten jeweils eine Verfügbarkeitsprüfung an. Prüfen Sie mehrere, denn jeder zeigt nur das eigene Netz.</li>
  <li><strong>Tarifvergleich:</strong> Ein Vergleichsrechner zeigt nach Eingabe der Adresse, welche Tarife angeboten werden – auch DSL und Kabel als Alternative.</li>
</ol>

{{stoerer:dsl|Welche Internettarife gibt es an Ihrer Adresse in der Ortenau? Der Vergleich zeigt alle verfügbaren Angebote auf einen Blick.}}

<h2>Orte in der Ortenau</h2>
<p>Für die folgenden Orte habe ich zusammengetragen, was sich zum Ausbau belegen lässt. Weitere Orte ergänze ich, sobald ich verlässliche Informationen habe – Ortsseiten ohne echten Inhalt gibt es hier bewusst nicht.</p>
<div class="karten">
  <a class="karte" href="/ratgeber/ortenau/offenburg/"><strong>Offenburg</strong><span>Kreisstadt, Bahnknoten, Sitz von Technik-Lanz</span></a>
  <a class="karte" href="/ratgeber/ortenau/oberkirch/"><strong>Oberkirch</strong><span>Renchtal: geförderter Ausbau in mehreren Phasen</span></a>
</div>
<!-- TODO weitere Ortsseiten: Lahr, Kehl, Achern, Gengenbach, Ettenheim, Haslach, Hausach, Wolfach – erst mit belegten Fakten (Gemeinde-Website / Breitband Ortenau) anlegen. -->

<h2>Mobilfunk in Tal und Ebene</h2>
<p>In der Rheinebene ist die Mobilfunkversorgung meist gut. In den engen Schwarzwaldtälern – Kinzigtal, Renchtal, Harmersbachtal – hängt der Empfang dagegen stark vom Netz und vom genauen Standort ab. Wer dort wohnt oder pendelt, sollte das Netz nach eigener Erfahrung wählen und nicht nur nach dem Preis. Mehr dazu im <a href="/ratgeber/mobilfunk/">Mobilfunk-Ratgeber</a>.</p>
`,
    faq: [
      ["Wer baut Glasfaser in der Ortenau?", "Im geförderten Ausbau die Breitband Ortenau GmbH & Co. KG der Kommunen, mit Vodafone als Partner für den Netzbetrieb. Eigenwirtschaftlich bauen unter anderem Telekom, Deutsche Glasfaser und UGG aus."],
      ["Woher weiß ich, ob meine Straße Glasfaser bekommt?", "Am zuverlässigsten über die Website Ihrer Gemeinde und die Adressprüfungen der Anbieter. Prüfen Sie mehrere Anbieter, da jeder nur sein eigenes Netz anzeigt."],
    ],
  },

  // ───────────────────────── Offenburg ─────────────────────────
  {
    path: "/ratgeber/ortenau/offenburg/", typ: "artikel", stand: STAND, prio: 0.7,
    title: "Glasfaser und Internet in Offenburg: Anbieter, Ausbau, Tipps vor Ort",
    description: "Internet in Offenburg: Welche Anbieter in der Kreisstadt Glasfaser bauen, was Pendler am Bahnknoten beachten sollten und wie Sie die Verfügbarkeit prüfen.",
    h1: "Internet und Glasfaser in Offenburg",
    kurz: "Offenburg", teaser: "Kreisstadt, Bahnknoten, Sitz von Technik-Lanz", crumbs: [R, O, { name: "Offenburg", path: "/ratgeber/ortenau/offenburg/" }],
    weiter: ["/ratgeber/ortenau/", "/ratgeber/glasfaser/", "/ratgeber/mobilfunk/"],
    inhalt: `
<p class="lead">Offenburg ist nicht nur die Kreisstadt der Ortenau, sondern auch mein eigener Standort. Viele meiner Kunden kommen aus der Kernstadt und den Ortsteilen – deshalb kenne ich die typischen Fragen hier besonders gut.</p>

<h2>Glasfaser in Offenburg: wer baut aus?</h2>
<p>In Offenburg treffen mehrere Ausbauwege aufeinander. Die Telekom ist in der Stadt seit Langem aktiv: Bereits 2011 kündigte sie an, gemeinsam mit der Stadt und Wohnungsunternehmen rund 13.000 Haushalte in der Oststadt, im Nordwesten und im Südwesten an ihr Glasfasernetz anzubinden. Heute betreibt sie eine eigene Ausbauseite für Offenburg mit Adressprüfung.</p>
<p>Vodafone versorgt in mehreren Ortenauer Städten, darunter Offenburg, Gewerbegebiete über eigene Glasfasernetze. Für Unternehmen in den Gewerbegebieten lohnt sich deshalb ein Blick auf die Geschäftskundenangebote.</p>
<!-- TODO: Aktueller Stand FTTH-Ausbau Offenburg Kernstadt/Ortsteile (Stadt Offenburg, Telekom-Ausbauseite) prüfen und ergänzen, mit Datum. -->
<p>Ob an Ihrer Adresse schon echte Glasfaser bis ins Haus (FTTH) liegt oder noch VDSL über den Verteilerkasten, unterscheidet sich teils von Straße zu Straße. Prüfen Sie deshalb die Verfügbarkeit adressgenau, bei mehreren Anbietern.</p>

<h2>Kernstadt und Ortsteile</h2>
<p>Zu Offenburg gehören neben der Kernstadt elf Ortschaften: Bohlsbach, Bühl, Elgersweier, Fessenbach, Griesheim, Rammersweier, Waltersweier, Weier, Windschläg, Zell-Weierbach und Zunsweier. <!-- TODO: Ortsteilliste mit offenburg.de abgleichen --> Gerade in den Ortschaften am Rand der Rebhänge ist die Leitungslänge zum nächsten Verteiler oft größer als in der Kernstadt – bei DSL macht sich das in der Geschwindigkeit bemerkbar. Hier ist ein Glasfaseranschluss besonders lohnend, sobald er angeboten wird.</p>

{{stoerer:dsl|Wohnen Sie in Offenburg oder einer der Ortschaften? Der Vergleich zeigt, welche Internettarife an Ihrer Adresse verfügbar sind.}}

<h2>Pendeln am Bahnknoten Offenburg</h2>
<p>Offenburg ist ein Bahnknoten: Hier treffen die Rheintalbahn zwischen Karlsruhe und Basel und die Schwarzwaldbahn Richtung Villingen und Konstanz zusammen. Wer täglich pendelt, kennt das Problem: Auf der Schwarzwaldbahn mit ihren vielen Tunneln reißt die Verbindung regelmäßig ab. Ein Tarif mit ausreichend Datenvolumen hilft wenig, wenn das Netz fehlt – hier lohnt es sich, Kollegen zu fragen, mit welchem Netz sie auf der Strecke die besten Erfahrungen machen.</p>
<p>Für Fahrten nach Straßburg gilt EU-Roaming: Dort surfen Sie zu Inlandskonditionen. Mehr dazu im <a href="/ratgeber/mobilfunk/">Mobilfunk-Ratgeber</a>.</p>

<h2>Homeoffice in Offenburg</h2>
<p>Viele Offenburger arbeiten zumindest teilweise von zu Hause, etwa für Arbeitgeber in Straßburg, Karlsruhe oder Freiburg. Für Videokonferenzen zählt vor allem der Upload. Wer noch über VDSL angebunden ist, sollte prüfen, ob in der eigenen Straße schon Glasfaser angeboten wird – der Unterschied im Upload ist enorm.</p>

<div class="box"><h3>Hilfe vor Ort</h3>
<p>Router einrichten, WLAN im ganzen Haus, Netzwerk für Praxis oder Büro: Als IT-Dienstleister mit Sitz in Offenburg komme ich auch persönlich vorbei.</p></div>

{{rechner:dsl}}
`,
    faq: [
      ["Gibt es in Offenburg schon Glasfaser?", "Ja, in Teilen der Stadt. Die Telekom baut seit Jahren aus und bietet eine Adressprüfung für Offenburg an. Ob Ihre Straße dabei ist, zeigt nur die adressgenaue Verfügbarkeitsprüfung."],
      ["Warum ist mein DSL in den Ortschaften langsamer als in der Kernstadt?", "Bei DSL sinkt die Geschwindigkeit mit der Leitungslänge zwischen Verteilerkasten und Haus. In den Ortschaften sind diese Wege oft länger."],
      ["Welches Handynetz ist auf der Schwarzwaldbahn am besten?", "Das lässt sich nicht pauschal sagen und ändert sich mit dem Netzausbau. In den Tunneln gibt es bei allen Netzen Lücken. Fragen Sie Mitpendler nach ihren Erfahrungen."],
    ],
  },

  // ───────────────────────── Oberkirch ─────────────────────────
  {
    path: "/ratgeber/ortenau/oberkirch/", typ: "artikel", stand: STAND, prio: 0.7,
    title: "Glasfaser in Oberkirch: Ausbauphasen, Anbieter und Tipps fürs Renchtal",
    description: "Glasfaserausbau in Oberkirch: wie die Stadt in mehreren Förderphasen ausbaut, welche Rolle Vodafone im Renchtal spielt und worauf Sie in den Ortsteilen achten sollten.",
    h1: "Glasfaser und Internet in Oberkirch",
    kurz: "Oberkirch", teaser: "Geförderter Ausbau im Renchtal", crumbs: [R, O, { name: "Oberkirch", path: "/ratgeber/ortenau/oberkirch/" }],
    weiter: ["/ratgeber/ortenau/", "/ratgeber/glasfaser/", "/ratgeber/ortenau/offenburg/"],
    inhalt: `
<p class="lead">Oberkirch am Eingang des Renchtals zeigt gut, wie Glasfaserausbau in der Ortenau funktioniert: in mehreren geförderten Phasen, ergänzt durch eigenwirtschaftlichen Ausbau – mit dem Ziel, am Ende alle Gebäude zu erreichen.</p>

<h2>Ausbau in Phasen bis zur Vollversorgung</h2>
<p>Oberkirch baut sein Glasfasernetz gemeinsam mit der Breitband Ortenau GmbH &amp; Co. KG in mehreren Förderphasen aus. Nach einer Präsentation der Stadt vom Januar 2025 konnte für die vierte Ausbauphase im Förderaufruf 2024 ein finaler Förderbescheid erreicht werden. Nach Umsetzung dieser Phase und des eigenwirtschaftlichen Ausbaus soll Oberkirch zu 100 % mit Glasfaser versorgt sein.</p>
<!-- TODO: Zeitplan Phase 4 und aktueller Stand (oberkirch.de, Seite Glasfaserausbau) ergänzen, mit Datum. -->
<p>Für Sie bedeutet das: Auch wenn Ihre Straße heute noch nicht angeschlossen ist, ist sie sehr wahrscheinlich in einer der Phasen vorgesehen. Die Stadt informiert auf ihrer Website über den Ausbau.</p>

<h2>Vodafone als Anbieter im Landkreisnetz</h2>
<p>Im geförderten Netz der Breitband Ortenau ist Vodafone der Partner für Betrieb und Vermarktung. Vodafone nennt Oberkirch und Tiergarten unter den Orten im Renchtal, in denen Anschaltungen vorbereitet werden. Schon 2019 hat Vodafone in Oberkirch mit dem Glasfaserausbau für ein Gewerbegebiet begonnen.</p>
<!-- TODO: Datum der Vodafone-Anschaltungsliste Renchtal prüfen. -->
<p>Wichtig: Im geförderten Netz ist der Hausanschluss an bestimmte Bedingungen und Fristen geknüpft. Wer die Frist verpasst, muss später unter Umständen selbst für den Anschluss zahlen. Achten Sie deshalb auf die Informationsschreiben der Stadt und der Anbieter.</p>

{{stoerer:dsl|Ist in Oberkirch an Ihrer Adresse schon ein Glasfasertarif buchbar? Der Vergleich zeigt es nach Eingabe der Adresse.}}

<h2>Ortsteile im Tal und auf der Höhe</h2>
<p>Zu Oberkirch gehören neben der Kernstadt mehrere Ortsteile, darunter Bottenau, Butschbach, Haslach, Nußbach, Ödsbach, Ringelbach, Stadelhofen, Tiergarten und Zusenhofen. <!-- TODO: Ortsteilliste mit oberkirch.de abgleichen --> Gerade bei Höfen und Streulagen in den Seitentälern sind die Wege lang – genau dort schafft der geförderte Ausbau den größten Fortschritt, weil sich ein Ausbau allein auf Unternehmensrechnung kaum lohnt.</p>

<h2>Mobilfunk im Renchtal</h2>
<p>Im Talboden ist der Empfang meist ordentlich, in Seitentälern und an Hanglagen schwankt er je nach Netz deutlich. Wer im Renchtal wohnt, sollte das Netz nach eigener Erfahrung auswählen und für das Homeoffice auf einen stabilen Festnetzanschluss setzen statt auf mobiles Internet.</p>

{{rechner:dsl}}
`,
    faq: [
      ["Bekommt ganz Oberkirch Glasfaser?", "Nach Planung der Stadt ja: Nach der vierten Förderphase und dem eigenwirtschaftlichen Ausbau soll Oberkirch vollständig mit Glasfaser versorgt sein."],
      ["Wer ist in Oberkirch Anbieter im geförderten Netz?", "Im Netz der Breitband Ortenau übernimmt Vodafone Betrieb und Vermarktung. Bei eigenwirtschaftlich ausgebauten Bereichen können andere Anbieter zuständig sein."],
      ["Kostet der Hausanschluss etwas?", "Im geförderten Ausbau ist der Anschluss innerhalb der vorgesehenen Fristen meist kostenlos oder stark vergünstigt. Wer später nachzieht, muss mit Kosten rechnen. Die Details nennt die Stadt."],
    ],
  },

  // ───────────────────────── Startseite (Inhalt in src/app/page.tsx) ─────────────────────────
  {
    path: '/', typ: 'start', stand: STAND, prio: 1,
    title: 'Internet, Handy & Fixkosten vergleichen – Technik-Lanz Offenburg',
    description: 'DSL, Glasfaser und Handytarife verständlich erklärt und fair verglichen – vom IT-Betrieb aus Offenburg. Dazu Strom, Gas und Reise über unser Partnerportal WebGuard Pro.',
    h1: 'Schneller surfen, günstiger telefonieren – mit Rat vom IT-Profi',
    crumbs: [], inhalt: '',
  },

  // ───────────────────────── IT-Hilfe ─────────────────────────
  {
    path: '/it-hilfe/', typ: 'artikel', stand: STAND, prio: 0.6,
    title: 'IT-Hilfe in Offenburg: Router, WLAN, Netzwerk & Websites | Technik-Lanz',
    description: 'Router einrichten, WLAN im ganzen Haus, Netzwerk für Büro und Praxis, Websites: persönliche IT-Hilfe von Technik-Lanz in Offenburg und der Ortenau.',
    h1: 'IT-Hilfe vor Ort in Offenburg und der Ortenau',
    kurz: 'IT-Hilfe vor Ort', teaser: 'Router, WLAN, Netzwerk, Websites', crumbs: [{ name: 'IT-Hilfe', path: '/it-hilfe/' }],
    weiter: ['/ratgeber/internetgeschwindigkeit-messen/', '/ratgeber/glasfaser/'],
    inhalt: `
<p class="lead">Der neue Tarif ist gebucht, aber das WLAN reicht nicht bis ins Kinderzimmer? Der Router steht im Keller, und im Büro bricht die Videokonferenz ab? Dafür gibt es Technik-Lanz: persönliche IT-Hilfe aus Offenburg.</p>

<h2>Wobei ich helfe</h2>
<div class="karten">
  <div class="karte"><strong>Router &amp; Anschluss</strong><span>Einrichten nach Anbieterwechsel, Glasfaser-Modem, Telefonie, Rufnummern</span></div>
  <div class="karte"><strong>WLAN im ganzen Haus</strong><span>Mesh-Systeme, Access Points, LAN-Verkabelung, Funklöcher beseitigen</span></div>
  <div class="karte"><strong>Netzwerk für Büro &amp; Praxis</strong><span>Router, Switches, Gastnetz, Drucker, Datensicherung</span></div>
  <div class="karte"><strong>Websites</strong><span>Moderne, schnelle Websites für kleine Unternehmen und Vereine</span></div>
</div>

<h2>So läuft es ab</h2>
<ol>
  <li><strong>Kurz anrufen oder schreiben</strong> und das Problem schildern.</li>
  <li><strong>Einschätzung:</strong> Vieles lässt sich schon am Telefon klären. Wenn nicht, vereinbaren wir einen Termin.</li>
  <li><strong>Vor Ort oder per Fernwartung</strong> – in Offenburg und der Ortenau.</li>
</ol>

<h2>Kontakt</h2>
<p>Telefon: <a href="tel:+491742638614">+49 174 263 8614</a><br>E-Mail: <a href="mailto:info@technik-lanz.de">info@technik-lanz.de</a></p>
<p>Neuer Internetvertrag nötig? Im <a href="/ratgeber/glasfaser/">Glasfaser-Ratgeber</a> und im <a href="/ratgeber/dsl/">DSL-Ratgeber</a> erkläre ich, worauf es ankommt.</p>
`,
  },

  // ───────────────────────── Rechtliches ─────────────────────────
  {
    path: '/werbehinweis/', typ: 'recht', stand: STAND, prio: 0.3,
    title: 'Werbehinweis und Transparenz | Technik-Lanz',
    description: 'Wie sich die Ratgeber von Technik-Lanz finanzieren: Affiliate-Werbung aus dem CHECK24-Partnerprogramm.',
    h1: 'Werbehinweis und Transparenz',
    crumbs: [{ name: 'Werbehinweis', path: '/werbehinweis/' }],
    inhalt: `
<p>Die Ratgeber auf technik-lanz.de finanzieren sich über Affiliate-Werbung. Ich binde Vergleichsrechner, Banner und Links aus dem Partnerprogramm von CHECK24 ein. Kommt über eines dieser Werbemittel ein verifizierter Vertragsabschluss oder eine verifizierte Anfrage zustande, erhalte ich eine Provision. Für Sie entstehen dadurch keine Mehrkosten.</p>
<h2>Meine Grundsätze</h2>
<ul>
  <li>Alle Ratgebertexte schreibe ich selbst. Werbemittel sind als Anzeige gekennzeichnet.</li>
  <li>Links zu Partnern sind technisch als Werbung gekennzeichnet (rel="sponsored").</li>
  <li>Die Vergleichsrechner werden bereitgestellt von der TARIFCHECK24 GmbH (powered by TARIFCHECK24 GmbH). Auf Reihenfolge und Auswahl der Tarife habe ich keinen Einfluss.</li>
  <li>Externe Rechner und Banner laden erst nach Ihrer Einwilligung.</li>
</ul>
<p>Vergleiche zu Strom, Gas, Girokonto, Reise und Mietwagen finden Sie bei <a href="https://webguard-pro.de/">WebGuard Pro</a>, ebenfalls ein Angebot von Technik-Lanz.</p>
`,
  },
  {
    path: '/impressum/', typ: 'recht', stand: STAND, prio: 0.2,
    title: 'Impressum | Technik-Lanz',
    description: 'Impressum von technik-lanz.de.',
    h1: 'Impressum',
    crumbs: [{ name: 'Impressum', path: '/impressum/' }],
    inhalt: `
<h2>Angaben gemäß § 5 DDG</h2>
<p>${'Technik-Lanz'}<br>Inhaber: Daniel Lanz<br>Vogelbeerweg 5<br>77656 Offenburg<br>Deutschland</p>
<h2>Kontakt</h2>
<p>Telefon: <a href="tel:+491742638614">+49 174 263 8614</a><br>E-Mail: <a href="mailto:info@technik-lanz.de">info@technik-lanz.de</a></p>
<h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
<p>Daniel Lanz, Vogelbeerweg 5, 77656 Offenburg</p>
<h2 id="vergleichsrechner">Hinweise zu Vergleichsrechnern</h2>
<p>Die Vergleichsrechner auf dieser Website werden bereitgestellt von der TARIFCHECK24 GmbH, Zollstr. 11b, 21465 Wentorf bei Hamburg (powered by TARIFCHECK24 GmbH).</p>
{{impressum}}
<h2>Verbraucherstreitbeilegung</h2>
<p>Ich bin nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
<h2>Haftung für Inhalte und Links</h2>
<p>Die Inhalte dieser Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität kann ich jedoch keine Gewähr übernehmen. Diese Website enthält Links zu externen Websites, auf deren Inhalte ich keinen Einfluss habe; dafür ist stets der jeweilige Anbieter verantwortlich. Bei Bekanntwerden von Rechtsverletzungen entferne ich solche Inhalte oder Links umgehend.</p>
<h2>Urheberrecht</h2>
<p>Die Texte und Gestaltung dieser Website unterliegen dem deutschen Urheberrecht. Der Bibelvers im Fußbereich stammt aus der Lutherbibel 1912 und ist gemeinfrei.</p>
`,
  },
  {
    path: '/datenschutz/', typ: 'recht', stand: STAND, prio: 0.2,
    title: 'Datenschutzerklärung | Technik-Lanz',
    description: 'Datenschutzerklärung von technik-lanz.de, inklusive Hinweisen zu den eingesetzten Vergleichsrechnern.',
    h1: 'Datenschutzerklärung',
    crumbs: [{ name: 'Datenschutz', path: '/datenschutz/' }],
    inhalt: `
<h2>1. Verantwortlicher</h2>
<p>Technik-Lanz, Inhaber Daniel Lanz, Vogelbeerweg 5, 77656 Offenburg<br>E-Mail: <a href="mailto:info@technik-lanz.de">info@technik-lanz.de</a>, Telefon: +49 174 263 8614</p>

<h2>2. Hosting und Server-Logfiles</h2>
<p>Diese Website wird auf einem eigenen Server in einem Rechenzentrum in Deutschland betrieben. Beim Aufruf werden technisch notwendige Daten verarbeitet (IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browser und Betriebssystem). Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO zur sicheren und stabilen Bereitstellung der Website. Server-Logfiles werden nach kurzer Zeit gelöscht.</p>
<!-- TODO: Hoster und Speicherdauer der Logfiles konkret benennen. -->

<h2>3. Keine Statistik- oder Werbe-Tracker</h2>
<p>Beim Lesen dieser Website setzen wir keine Analyse- oder Werbe-Tracker ein. Die Schriftarten werden lokal von unserem Server geladen. Ihre Auswahl für die Darstellung (hell, dunkel oder Systemeinstellung) speichern wir lokal in Ihrem Browser; sie wird nicht übertragen.</p>

<h2 id="vergleichsrechner">4. Vergleichsrechner und Affiliate-Werbung</h2>
<p>Im Ratgeber binden wir Werbemittel aus dem Partnerprogramm von CHECK24 ein. Die Vergleichsrechner werden bereitgestellt von der TARIFCHECK24 GmbH, Zollstr. 11b, 21465 Wentorf bei Hamburg. Für die Verarbeitung der Daten, die Sie in einen Vergleichsrechner eingeben oder nach dem Klick auf ein Werbemittel beim Anbieter angeben, ist der jeweilige Betreiber des Vergleichs verantwortlich; es gelten dessen Datenschutzhinweise.</p>
<h3>Eingesetzte Werbemittel je Bereich</h3>
<ul>
  <li><strong>Internet (DSL, Kabel, Glasfaser):</strong> DSL-Vergleich, Banner und Links auf den Seiten Glasfaser, DSL &amp; Kabel, Geschwindigkeit messen sowie den Seiten zur Region Ortenau – bereitgestellt von der TARIFCHECK24 GmbH.</li>
  <li><strong>Mobilfunk:</strong> Mobilfunk-Vergleich, Banner und Links auf der Seite Mobilfunk – bereitgestellt von der TARIFCHECK24 GmbH.</li>
</ul>
<p>Die Werbemittel werden über das CHECK24.net-Partnerprogramm von Servern unter check24.net ausgeliefert (unter anderem a.check24.net und files.check24.net). Weitere Informationen finden Sie in der <a href="https://www.check24.net" target="_blank" rel="noopener">Datenschutzerklärung von CHECK24.net</a>.</p>
<h3>Laden erst nach Einwilligung</h3>
<p>Vergleichsrechner und Banner werden von Servern des Anbieters geladen. Dabei werden unter anderem Ihre IP-Adresse und Geräteinformationen übertragen, und der Anbieter kann Cookies setzen, um eine Vermittlung zuzuordnen. Diese Inhalte laden wir erst, wenn Sie auf „Rechner laden“ klicken (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Haben Sie das automatische Laden erlaubt, speichern wir diese Entscheidung lokal in Ihrem Browser. Sie können sie hier widerrufen:</p>
{{widerruf}}
<p>Textlinks zu Vergleichen (gekennzeichnet als Anzeige oder mit „… vergleichen“) führen direkt zu CHECK24. Erst mit dem Klick werden Daten an den Anbieter übertragen.</p>
<h3>Provision</h3>
<p>Kommt über ein Werbemittel ein verifizierter Vertragsabschluss oder eine verifizierte Anfrage zustande, erhalten wir eine Provision. Personenbezogene Daten von Ihnen erhalten wir dabei nicht.</p>

<h2>5. Kontakt per E-Mail oder Telefon</h2>
<p>Wenn Sie uns kontaktieren, verarbeiten wir Ihre Angaben zur Bearbeitung der Anfrage (Art. 6 Abs. 1 lit. b bzw. f DSGVO) und löschen sie, sobald sie nicht mehr erforderlich sind.</p>

<h2>6. Ihre Rechte</h2>
<p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Recht, eine erteilte Einwilligung jederzeit zu widerrufen. Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren, etwa beim Landesbeauftragten für den Datenschutz und die Informationsfreiheit Baden-Württemberg.</p>
`,
  },
];

export const seiteFuer = (path: string) => seiten.find((x) => x.path === path)

export const ICON: Record<string, string> = {
  '/ratgeber/': 'ratgeber', '/ratgeber/glasfaser/': 'glasfaser', '/ratgeber/dsl/': 'dsl', '/ratgeber/mobilfunk/': 'handy',
  '/ratgeber/internetgeschwindigkeit-messen/': 'tacho', '/ratgeber/ortenau/': 'region',
  '/ratgeber/ortenau/offenburg/': 'region', '/ratgeber/ortenau/oberkirch/': 'region', '/it-hilfe/': 'werkzeug',
}

export const KERNPUNKTE: Record<string, string[]> = {
  '/ratgeber/glasfaser/': [
    'Nur FTTH und FTTB sind echte Glasfaser – FTTC ist technisch VDSL.',
    'In der Vorvermarktung ist der Hausanschluss oft kostenlos.',
    'Den WLAN-Plan für das ganze Haus vor der Installation machen.',
  ],
  '/ratgeber/dsl/': [
    'Bei DSL entscheidet die Entfernung zum Verteilerkasten über das Tempo.',
    'Kabel bietet mehr Spitze, wird aber im Straßenzug geteilt.',
    'Den neuen Anbieter kündigen lassen – dann gibt es keine Lücke.',
  ],
  '/ratgeber/mobilfunk/': [
    'SIM-only ist fast immer günstiger als ein Vertrag mit Handy.',
    'Nach der Mindestlaufzeit ist jeder Vertrag monatlich kündbar.',
    'Achtung Schweiz: nicht EU, Roaming oft teuer.',
  ],
  '/ratgeber/internetgeschwindigkeit-messen/': [
    'Immer zuerst per LAN-Kabel messen, nicht per WLAN.',
    'Die Breitbandmessung der Bundesnetzagentur ist der offizielle Nachweis.',
    'Bei dauerhaft zu wenig Tempo dürfen Sie mindern oder kündigen.',
  ],
  '/ratgeber/ortenau/offenburg/': [
    'Die Telekom baut in Offenburg seit Jahren Glasfaser aus.',
    'In den Ortschaften sind DSL-Leitungen oft länger und langsamer.',
    'Pendler auf der Schwarzwaldbahn: Netz nach Erfahrung wählen.',
  ],
  '/ratgeber/ortenau/oberkirch/': [
    'Nach Phase 4 soll Oberkirch vollständig mit Glasfaser versorgt sein.',
    'Im geförderten Netz ist Vodafone Partner für Betrieb und Vermarktung.',
    'Fristen für den kostenlosen Hausanschluss beachten.',
  ],
}
