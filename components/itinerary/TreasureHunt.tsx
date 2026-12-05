// TreasureHunt: the smallest fun Itinerary — a birthday treasure hunt in the garden, planned like a trip. Every clue
// is a stop with its own icon, the way to the next clue is written under it, and the treasure waits at the end.
//
// What it shows:
// - days: one day with its stops; each stop has a time ("15:00"), a title, a kind, a place, a note and a transfer
//   (the way to the next stop).
// - kinds: our own stop kinds with their icon and colour (a theme token) next to the built-in ones (flight, train,
//   drive, stay, food, sight, event).
// - title and labels: the heading over the day and the Turkish words for the counts.
// - Without `now` nothing is marked done or current: a plan, not a live trip. The stops wave in when a day opens;
//   reduced motion (or motion={false}) turns the wave off.
// When to use it: a party plan, a scavenger hunt, a school trip, any day of steps.
import { Itinerary } from "march/life"
import { star, sparkles } from "march/icons"

const HUNT = [{
  date: "2027-05-15",
  title: "Ece'nin 8. yaş günü",
  stops: [
    { time: "15:00", title: "Haritayı al", kind: "clue", place: "Kapı önü", note: "İlk ipucu zarfın içinde.", transfer: "20 adım bahçeye" },
    { time: "15:10", title: "Salıncağın altına bak", kind: "clue", place: "Salıncak", note: "Kırmızı taşın altında ikinci ipucu var.", transfer: "Çitin yanından ağaca" },
    { time: "15:20", title: "Ağaç evine tırman", kind: "clue", place: "Ağaç ev", transfer: "Merdivenden in, çiçeklere koş" },
    { time: "15:30", title: "Hazine!", kind: "treasure", place: "Lale tarhı", note: "Sandıkta herkes için bir sürpriz." },
    { time: "15:45", title: "Pasta zamanı", kind: "food", place: "Veranda" },
  ],
}]

export function TreasureHunt() {
  // kinds: clue and treasure are ours; "food" is a built-in kind and keeps its own icon.
  return <Itinerary days={HUNT} title="🗺️ Hazine avı"
    kinds={{ clue: { icon: star, color: "brand-purple" }, treasure: { icon: sparkles, color: "brand-gold" } }}
    labels={{ stops: (n: number) => `${n} durak`, days: (n: number) => `${n} gün` }} />
}
