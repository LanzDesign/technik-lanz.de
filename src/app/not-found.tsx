import Link from 'next/link'

export default function NichtGefunden() {
  return (
    <div className="rumpf">
      <main className="artikel">
        <h1>Seite nicht gefunden</h1>
        <p>Diese Seite gibt es nicht (mehr). Zurück zur <Link href="/">Startseite</Link> oder zu den <Link href="/ratgeber/">Ratgebern</Link>.</p>
      </main>
    </div>
  )
}
