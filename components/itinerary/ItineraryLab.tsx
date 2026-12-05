// ItineraryLab: the full-featured Itinerary example; it uses every prop at least once.
//
// Props shown here: days, title, now, open + setOpen (bind:open), onPlace, kinds, labels (stops, days, today, now,
// done, openPlace), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// ItineraryLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Itinerary, type ItineraryDay, type ItineraryStop } from "march/life"
import { Toggle, Button } from "march/ui"
import { star } from "march/icons"

// A fixed "now": 14 July 2027, 11:00 in the visitor's own time zone (stop times are local too), so the done / now /
// next marks are the same on every machine. In a real app pass Date.now().
const NOW = new Date(2027, 6, 14, 11, 0).getTime()

const DAYS: ItineraryDay[] = [
  { date: "2027-07-14", title: "Ege kıyısı", stops: [
    { time: "09:00", title: "Kahvaltı", kind: "food", place: "Alaçatı", transfer: "15 dk yürüyüş" },
    { time: "10:30", end: "12:00", title: "Rüzgâr sörfü dersi", kind: "lesson", place: "Pırlanta plajı", note: "Mayo ve havlu getirin.", transfer: "10 dk araçla" },
    { time: "13:00", title: "Otele dönüş", kind: "stay", place: "Çeşme" },
  ] },
  { date: "2027-07-15", title: "Antik kent", stops: [
    { time: "09:30", title: "Efes", kind: "sight", place: "Selçuk", transfer: "20 dk araçla" },
    { time: "13:00", title: "Şirince'de öğle yemeği", kind: "food", place: "Şirince" },
  ] },
  { date: "2027-07-16", title: "Dönüş", stops: [
    { time: "11:00", title: "İzmir → Ankara treni", kind: "train", place: "Basmane Garı" },
  ] },
]

export function ItineraryLab() {
  // Everything the panel changes, as signals.
  let $open: string[] = ["2027-07-14"]
  let $live = true
  let $still = false
  let $place = "—"
  return <div class="lab-itin" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Toggle label="Şu anı göster" bind:value={$live} />
      <Toggle label="Hareketsiz" bind:value={$still} />
      <Button size="sm" variant="ghost" on:click={() => { $open = DAYS.map((d) => d.date) }}>Hepsini aç</Button>
      <Button size="sm" variant="ghost" on:click={() => { $open = [] }}>Hepsini kapat</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `açık günler: ${$open.length} · yer: ${$place}`}</p>
    {/* The props, group by group:
        - days: the days in order; each stop has time (and end), title, kind, place, note and transfer.
        - title: the heading over the days; labels.days(n) writes the count next to it.
        - now: the time it is (epoch ms or a Date); stops before it are done, the running one is "now" (a pulsing
          badge), today's day gets labels.today and opens first. Leave it out for a plan without marks.
        - bind:open: the open days by date. Unbound, the default is today (else the first day); bound, our signal
          decides, so the Lab starts with today's date and the buttons write the whole list.
        - onPlace(stop, day): places become buttons, named by labels.openPlace(place).
        - kinds: our own kinds ("lesson" here) with an icon and a theme colour.
        - motion: false / "none": no wave when a day opens, no pulse (reduced motion does the same).
        - class: our class on the root. */}
    <Itinerary class="lab-itin-trip" days={DAYS} title="Ege turu" now={() => ($live ? NOW : undefined)}
      bind:open={$open} onPlace={(stop: ItineraryStop, day: ItineraryDay) => { $place = `${stop.place} (${day.date})` }}
      kinds={{ lesson: { icon: star, color: "brand-blue" } }} motion={() => ($still ? "none" : true)}
      labels={{ stops: (n: number) => `${n} durak`, days: (n: number) => `${n} gün`, today: "Bugün", now: "Şimdi", done: "Bitti", openPlace: (p: string) => `${p} haritada aç` }} />
  </div>
}
