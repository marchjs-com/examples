// SupportDeskPlanner: a real support desk screen. The team works from four offices; the lead picks "in how many hours"
// with a slider and sees every office's time at that moment, which offices are open (09:00–18:00) and whether a
// meeting then is fair for everyone. Offices can be added and removed.
//
// What it shows:
// - layout="list" + variant="digital": compact rows with big digits, good for a side panel.
// - time: a fixed instant instead of "now" (here now + the slider's hours), the meeting-planner case. A fixed time
//   does not tick; leave `time` out for a live clock.
// - reference: the zone the differences are counted from (the lead sits in Istanbul), not the device's.
// - editable + bind:zones: a TimeZonePicker adds a city and each row's × removes it; the list stays ours, so the
//   "open offices" badge below is computed from the same array.
// - hour12={false}: always 24-hour digits, whatever the page's language.
// When to use it: team pages, support rotas, trip planners, any "what time is it there" screen.
import { WorldClock, type WorldZone } from "march/time"
import { Card, Badge, Slider } from "march/ui"

const START: WorldZone[] = [
  { zone: "Europe/Istanbul", label: "İstanbul (merkez)" },
  { zone: "Europe/London", label: "Londra" },
  { zone: "America/New_York", label: "New York" },
  { zone: "Asia/Singapore", label: "Singapur" },
]

// The hour (0–23) of an instant in a zone; Intl does the time-zone maths.
const hourIn = (zone: string, ms: number): number =>
  Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: zone }).format(new Date(ms)))
const zoneOf = (z: WorldZone): string => (typeof z === "string" ? z : z.zone)

export function SupportDeskPlanner() {
  // The base instant is taken once, so the planner shows a stable moment while you slide.
  const base = Date.now()
  let $zones: WorldZone[] = START
  let $hours = 0
  const $at = base + $hours * 3_600_000
  // Offices inside working hours at the chosen moment: the same array the clock shows.
  const $open = $zones.filter((z) => { const hh = hourIn(zoneOf(z), $at); return hh >= 9 && hh < 18 }).length
  return <Card title="Destek masası · vardiya planı" subtitle="Toplantı için bir an seç; ofislerin saatini gör">
    <div sx={{ flex: "col", gap: 3 }}>
      <div sx={{ flex: ["row", "wrap"], gap: 3 }} style={{ alignItems: "center" }}>
        {/* The slider moves the planned moment; format shows "+5 sa" on its thumb. */}
        <div style={{ flex: "1 1 14rem" }}>
          <Slider aria-label="Kaç saat sonra" min={0} max={23} step={1} bind:value={$hours} format={(v: number) => (v === 0 ? "şimdi" : `+${v} sa`)} />
        </div>
        {/* The badge turns green when every office is open: a fair moment for a team call. */}
        <Badge tone={() => ($open === $zones.length ? "success" : "neutral")}>{() => `${$open} / ${$zones.length} ofis açık`}</Badge>
      </div>
      <WorldClock variant="digital" layout="list" hour12={false} editable bind:zones={$zones}
        reference="Europe/Istanbul" time={() => $at}
        labels={{ same: "Merkezle aynı", tomorrow: "Yarın", yesterday: "Dün", add: "Ofis ekle", remove: (city: string) => `${city} ofisini kaldır`, day: "Gündüz", night: "Gece", label: "Ofislerin saati" }} />
    </div>
  </Card>
}
