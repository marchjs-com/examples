// CappadociaTrip: a real travel-app screen — a three-day trip to Cappadocia. The stops that are over fade, the current
// one pulses with a "Şimdi" badge, today's day opens by itself, and every place is a button that shows it in our own
// panel (in your app: open it on a map, copy the address).
//
// What it shows:
// - now: the time it is. Here a fixed moment during the trip (the second day, 11:00 local time) so the page always
//   shows a trip in progress; in a real app pass Date.now() (and refresh it every minute if the page stays open).
// - Stop times are "HH:MM" on the day's date in the visitor's local time, or a full ISO time when the zone matters.
// - onPlace(stop, day): turns every place into a link-style button, named "… haritada aç" for screen readers.
// - bind:open: the open days come back as their dates; our "Tüm günleri aç" button writes all of them.
// - labels: today / now / the counts and the place button's accessible name in Turkish.
// When to use it: a tour operator's trip page, a conference schedule over several days, a school trip.
import { Itinerary, type ItineraryDay, type ItineraryStop } from "march/life"
import { Card, Button } from "march/ui"

const TRIP: ItineraryDay[] = [
  { date: "2027-04-22", title: "Varış", stops: [
    { time: "08:15", end: "09:35", title: "İstanbul → Kayseri uçuşu", kind: "flight", place: "Kayseri Havalimanı", transfer: "1 sa 10 dk servis" },
    { time: "11:00", title: "Mağara otele giriş", kind: "stay", place: "Göreme", transfer: "10 dk yürüyüş" },
    { time: "13:00", title: "Testi kebabı öğle yemeği", kind: "food", place: "Avanos" },
  ] },
  { date: "2027-04-23", title: "Balonlar ve vadiler", stops: [
    { time: "05:30", end: "07:30", title: "Gün doğumunda balon", kind: "sight", place: "Göreme", note: "Rüzgâr uygun değilse ertesi güne kayar.", transfer: "15 dk araçla" },
    { time: "10:30", end: "13:30", title: "Güvercinlik Vadisi yürüyüşü", kind: "sight", place: "Uçhisar", transfer: "20 dk araçla" },
    { time: "15:00", title: "Çömlek atölyesi", kind: "event", place: "Avanos" },
  ] },
  { date: "2027-04-24", title: "Dönüş", stops: [
    { time: "10:00", title: "Yeraltı şehri", kind: "sight", place: "Derinkuyu", transfer: "1 sa araçla" },
    { time: "17:20", title: "Kayseri → İstanbul treni", kind: "train", place: "Kayseri Garı" },
  ] },
]

// A fixed "now" on the second day at 11:00, built in local time like the stop times.
const NOW = new Date(2027, 3, 23, 11, 0).getTime()

export function CappadociaTrip() {
  let $open: string[] = ["2027-04-23"]
  let $place = ""
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "40rem" }}>
    <Card title="Kapadokya, 3 gün">
      <div sx={{ flex: "col", gap: 3 }}>
        <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
          <Button size="sm" variant="secondary" on:click={() => { $open = TRIP.map((d) => d.date) }}>Tüm günleri aç</Button>
          <Button size="sm" variant="ghost" on:click={() => { $open = [] }}>Hepsini kapat</Button>
        </div>
        {/* The days are Disclosures (a summary a keyboard user opens with Enter or Space); each holds a Timeline. */}
        <Itinerary days={TRIP} now={NOW} bind:open={$open}
          onPlace={(stop: ItineraryStop, day: ItineraryDay) => { $place = `${stop.place} · ${day.title ?? day.date} · ${stop.title}` }}
          labels={{ stops: (n: number) => `${n} durak`, days: (n: number) => `${n} gün`, today: "Bugün", now: "Şimdi", done: "Bitti", openPlace: (p: string) => `${p} haritada aç` }} />
        {/* Our own place panel: role="status" announces the chosen place politely. */}
        <p role="status" sx={{ text: "sm", color: "muted" }}>{() => ($place ? `📍 ${$place}` : "Bir yere dokunun; burada gösterelim.")}</p>
      </div>
    </Card>
  </div>
}
