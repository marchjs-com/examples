import { Countdown } from "march/time"
import { Button, Card, Badge } from "march/ui"

// A HADİ event card: the evening run on the Moda seaside (Kadıköy, İstanbul) starts soon. The countdown sits on the
// card, and when the run starts the badge turns to "Başladı" and the button from "Katıl" (join) to "Canlı takip et"
// (follow live).
// Use this pattern whenever something on the page must change at a moment: a sale that opens, doors that open, a live
// stream that begins. `onEnd` is the one place where that change happens.

export function EventStarts() {
  // In a real app the start comes from your API as an ISO time with its offset, e.g. "2026-12-05T18:30:00+03:00":
  // the offset keeps it right for a viewer in any time zone. Here it is "26 hours and 12 minutes from now" so the demo
  // always has something to count.
  const start = Date.now() + 26 * 36e5 + 12 * 6e4
  // `$live` flips once, from onEnd. Everything that depends on it (badge, button text) follows by itself.
  let $live = false
  // Countdown props:
  // - variant="flip" with size="sm": small split-flap cards that fit a card without taking it over.
  // - labels.name: the accessible name ("Koşuya kalan süre: 1 gün, 2 saat, 12 dakika"); labels.ended: the end text.
  // - onEnd: called once when the time comes. It is also called at mount when the start is already past, so a page
  //   opened after the start shows the live state straight away.
  // Motion: the cards fold on every change and the end text springs in with a glow; motion={false} turns it all off
  // (reduced motion does the same automatically).
  return <Card>
    <div sx={{ flex: "col", gap: 3 }}>
      <div sx={{ flex: ["row", "between", "wrap"], gap: 2 }}>
        <span sx={{ text: "bold" }}>Moda sahilinde akşam koşusu</span>
        {/* The badge says the state in words too, so colour is never the only sign. */}
        <Badge tone={$live ? "success" : "info"}>{$live ? "Başladı" : "Yakında"}</Badge>
      </div>
      <span sx={{ color: "muted", text: "sm" }}>HADİ İstanbul · Kadıköy · 5 km · 112 kişi katılıyor</span>
      <Countdown to={start} variant="flip" size="sm" labels={{ name: "Koşuya kalan süre", ended: "Koşu başladı!" }}
        onEnd={() => { $live = true }} />
      <Button variant="primary">{$live ? "Canlı takip et" : "Katıl"}</Button>
    </div>
  </Card>
}
