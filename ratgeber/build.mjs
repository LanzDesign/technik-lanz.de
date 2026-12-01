// Erzeugt die statischen Ratgeberseiten nach dem React-Build (npm run build).
// Jede Seite bekommt eigenes HTML mit title, description, canonical, Schema.org – ohne JavaScript-Rendering.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { seiten, SITE, BETRIEB } from "./seiten.mjs";

const HIER = path.dirname(fileURLToPath(import.meta.url));
const BUILD = path.resolve(HIER, "../build");
const WM = JSON.parse(fs.readFileSync(path.resolve(HIER, "../src/werbemittel.json"), "utf8"));
const HEUTE = new Date().toISOString().slice(0, 10);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (p) => SITE + p;
const SPARTEN = { dsl: "DSL- und Glasfaser-Tarife", mobilfunk: "Handytarife" };
const ZIELSEITE = { dsl: "/ratgeber/glasfaser/", mobilfunk: "/ratgeber/mobilfunk/" };

// ---------- Werbemittel ----------
const linkUrl = (key) => WM[key]?.direktlink?.match(/https?:\/\/[^\s"'<>]+/)?.[0] || null;
function rechner(key) {
  const code = WM[key]?.rechner;
  const titel = SPARTEN[key];
  const innen = code
    ? `<template>${code}</template>
      <div class="wm-ziel"></div>
      <div class="wm-platz">
        <p>Der Vergleichsrechner für ${titel} wird von einem externen Anbieter geladen. Dabei können Cookies gesetzt und Daten an den Anbieter übertragen werden (siehe <a href="/datenschutz">Datenschutz</a>).</p>
        <button type="button" class="btn wm-laden">Rechner laden</button>
        <label><input type="checkbox" class="wm-immer"> Externe Vergleichsrechner künftig automatisch laden</label>
      </div>`
    : linkUrl(key)
    ? `<!-- TODO CHECK24 CODE: ${key}.rechner (Direktlink als Ersatz) -->
      <div class="wm-platz">
        <p><strong>Tarife für Ihre Adresse vergleichen</strong></p>
        <p>Der Vergleich zeigt nach Eingabe Ihrer Daten, welche ${titel} verfügbar sind.</p>
        <a class="btn" href="${esc(linkUrl(key))}" rel="sponsored nofollow noopener" target="_blank">${titel} vergleichen →</a>
        <p style="margin-top:10px;font-size:.8rem">Der Vergleich öffnet sich in einem neuen Tab bei CHECK24.</p>
      </div>`
    : `<!-- TODO CHECK24 CODE: ${key}.rechner -->
      <div class="wm-platz">
        <p><strong>Der Vergleichsrechner für ${titel} wird gerade eingerichtet.</strong></p>
        <p>Bis dahin finden Sie oben im Text alle Kriterien, auf die es beim Vergleich ankommt.</p>
      </div>`;
  return `<section class="rechner" id="vergleich" aria-label="Tarifvergleich">
    <h2>${titel} vergleichen</h2>
    <div class="wm" ${code ? 'data-wm="rechner"' : ""}>${innen}</div>
    <p class="powered">powered by TARIFCHECK24 GmbH</p>
  </section>`;
}

function stoerer(key, text) {
  const banner = WM[key]?.banner;
  const ziel = ZIELSEITE[key];
  const bannerHtml = banner
    ? `<div class="wm" data-wm="banner" style="min-height:0"><template>${banner}</template><div class="wm-ziel"></div></div>`
    : `<!-- TODO CHECK24 CODE: ${key}.banner -->`;
  return `<aside class="stoerer" aria-label="Anzeige">
    <span class="anz">Anzeige · Tarifvergleich</span>
    <p>${text}</p>
    <a class="btn btn-line" href="${ziel}#vergleich">Zum Vergleichsrechner</a>
    ${bannerHtml}
  </aside>`;
}

function direktlink(key, text) {
  const code = WM[key]?.direktlink;
  const m = code && [linkUrl(key)];
  if (!m || !m[0]) return `<!-- TODO CHECK24 CODE: ${key}.direktlink --><a href="${ZIELSEITE[key]}#vergleich">${text}</a>`;
  return `<a href="${esc(m[0])}" rel="sponsored nofollow noopener" target="_blank">${text}</a>`;
}

function ersetze(html) {
  return html
    .replace(/\{\{rechner:(\w+)\}\}/g, (_, k) => rechner(k))
    .replace(/\{\{stoerer:(\w+)\|([^}]+)\}\}/g, (_, k, t) => stoerer(k, t))
    .replace(/\{\{link:(\w+)\|([^}]+)\}\}/g, (_, k, t) => direktlink(k, t));
}

// ---------- Schema.org ----------
function schema(s) {
  const crumbs = [{ name: "Startseite", path: "/" }, ...s.crumbs];
  const g = [{
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
  }];
  if (s.typ === "artikel") g.push({
    "@type": "Article",
    headline: s.h1, description: s.description, inLanguage: "de-DE",
    mainEntityOfPage: abs(s.path), dateModified: s.stand, datePublished: s.veroeffentlicht || s.stand,
    author: { "@type": "Person", name: BETRIEB.inhaber, url: SITE + "/" },
    publisher: { "@type": "Organization", name: BETRIEB.name, url: SITE + "/", logo: { "@type": "ImageObject", url: SITE + "/logo.png" } },
  });
  else g.push({ "@type": "CollectionPage", name: s.h1, description: s.description, url: abs(s.path), inLanguage: "de-DE" });
  if (s.faq?.length) g.push({
    "@type": "FAQPage",
    mainEntity: s.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") } })),
  });
  return JSON.stringify({ "@context": "https://schema.org", "@graph": g });
}

// ---------- Layout ----------
function seite(s) {
  const body = ersetze(s.inhalt);
  const hatWerbung = /\{\{(rechner|stoerer|link):/.test(s.inhalt);
  const crumbs = [{ name: "Startseite", path: "/" }, ...s.crumbs];
  const faq = s.faq?.length
    ? `<section class="faq"><h2>Häufige Fragen</h2>${s.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</section>`
    : "";
  const weiter = s.weiter?.length
    ? `<h2>Weiterlesen</h2><div class="karten">${s.weiter.map((p) => {
        const z = seiten.find((x) => x.path === p);
        return `<a class="karte" href="${p}"><strong>${z.kurz || z.h1}</strong><span>${z.teaser || ""}</span></a>`;
      }).join("")}</div>`
    : "";
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(s.title)}</title>
<meta name="description" content="${esc(s.description)}">
<link rel="canonical" href="${abs(s.path)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="${s.typ === "artikel" ? "article" : "website"}">
<meta property="og:title" content="${esc(s.title)}">
<meta property="og:description" content="${esc(s.description)}">
<meta property="og:url" content="${abs(s.path)}">
<meta property="og:site_name" content="Technik-Lanz">
<meta property="og:locale" content="de_DE">
<meta property="og:image" content="${SITE}/logo.png">
<meta name="theme-color" content="#0D0F12">
<link rel="icon" href="/favicon.ico">
<link rel="stylesheet" href="/ratgeber/_assets/ratgeber.css?v=${HEUTE}">
<script type="application/ld+json">${schema(s)}</script>
</head>
<body>
<header class="top"><div class="top-in">
  <a class="brand" href="/">&lt;TL/&gt; <b>technik-lanz</b></a>
  <nav aria-label="Hauptnavigation">
    <a href="/ratgeber/"${s.path === "/ratgeber/" ? ' aria-current="page"' : ""}>Ratgeber</a>
    <a href="/ratgeber/ortenau/"${s.path.startsWith("/ratgeber/ortenau/") ? ' aria-current="page"' : ""}>Region Ortenau</a>
    <a href="/#leistungen">IT-Leistungen</a>
    <a href="/#kontakt">Kontakt</a>
  </nav>
</div></header>
<main>
  <nav class="crumbs" aria-label="Brotkrumen"><ol>${crumbs.map((c, i) =>
    i === crumbs.length - 1 ? `<li aria-current="page">${c.name}</li>` : `<li><a href="${c.path}">${c.name}</a></li>`).join("")}</ol></nav>
  <h1>${s.h1}</h1>
  <p class="meta">Stand: ${s.stand.split("-").reverse().join(".")} · ${BETRIEB.inhaber}, ${BETRIEB.name} (${BETRIEB.ort})</p>
  ${hatWerbung ? `<p class="hinweis"><strong>Werbehinweis:</strong> Diese Seite enthält Affiliate-Werbung (Vergleichsrechner, Banner und Links des Vergleichsportals CHECK24). Kommt über diese Werbemittel ein verifizierter Vertragsabschluss oder eine verifizierte Anfrage zustande, erhalte ich eine Provision. Für Sie entstehen dadurch keine Mehrkosten, und die Inhalte dieses Ratgebers schreibe ich unabhängig davon selbst. <a href="/ratgeber/#werbung">Mehr dazu</a></p>` : ""}
  ${body}
  ${faq}
  ${weiter}
  <section class="cta">
    <h2>Technik-Probleme vor Ort?</h2>
    <p>Router einrichten, WLAN im ganzen Haus, Umzug des Anschlusses oder ein Netzwerk fürs Büro: Als IT-Dienstleister in ${BETRIEB.ort} helfe ich in der Ortenau auch persönlich.</p>
    <a class="btn" href="/#kontakt">Kontakt aufnehmen</a>
  </section>
</main>
<footer><div class="foot-in">
  <span>© ${new Date().getFullYear()} ${BETRIEB.name} · ${BETRIEB.ort}</span>
  <a href="/ratgeber/">Ratgeber</a><a href="/impressum">Impressum</a><a href="/datenschutz">Datenschutz</a><a href="/agb">AGB</a>
</div></footer>
${hatWerbung ? `<script src="/ratgeber/_assets/ratgeber.js?v=${HEUTE}" defer></script>` : ""}
</body>
</html>
`;
}

// ---------- Ausgabe ----------
if (!fs.existsSync(BUILD)) throw new Error("build/ fehlt – zuerst react-scripts build ausführen");
for (const s of seiten) {
  const dir = path.join(BUILD, s.path);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), seite(s));
}
fs.mkdirSync(path.join(BUILD, "ratgeber/_assets"), { recursive: true });
for (const f of ["ratgeber.css", "ratgeber.js"]) fs.copyFileSync(path.join(HIER, "assets", f), path.join(BUILD, "ratgeber/_assets", f));

// Sitemap: bestehende Seiten + Ratgeber
const basis = [
  ["/", "1.0", "weekly"], ["/impressum", "0.2", "yearly"], ["/datenschutz", "0.2", "yearly"], ["/agb", "0.2", "yearly"],
];
const urls = [
  ...basis.map(([p, pr, cf]) => `<url><loc>${abs(p)}</loc><lastmod>${HEUTE}</lastmod><changefreq>${cf}</changefreq><priority>${pr}</priority></url>`),
  ...seiten.map((s) => `<url><loc>${abs(s.path)}</loc><lastmod>${s.stand}</lastmod><changefreq>monthly</changefreq><priority>${s.prio || "0.7"}</priority></url>`),
];
fs.writeFileSync(path.join(BUILD, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);

console.log(`Ratgeber: ${seiten.length} Seiten erzeugt, Sitemap mit ${urls.length} URLs.`);
