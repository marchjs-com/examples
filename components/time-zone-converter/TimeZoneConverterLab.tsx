import { TimeZoneConverter } from "march/time"
import { Badge, Button } from "march/ui"

// TimeZoneConverterLab: every TimeZoneConverter prop in one place, the full-featured reference example.
// Props used: instant + setInstant (bind:instant), onChange, zones + setZones (bind:zones), onZonesChange, home,
// workHours, dayHours, step, hour12, locale, editable, nav, cityName, labels (group, add, cursor, home, dst, now,
// previousDay, nextDay, dayShift, difference), motion ({ glide, easing, enter, exit, duration }), color, class.
// Use it to look up a prop and as the fixture TimeZoneConverterLab.test.tsx checks.
// The instant is fixed (10 March 2026, 16:30 UTC = 19:30 in İstanbul) and the locale is set, so every row reads the
// same on any machine: New York is already on summer time (UTC−4) that day, Tokyo is past midnight.

const AT = Date.parse("2026-03-10T16:30:00Z")
const NAMES: Record<string, string> = { "Europe/Istanbul": "İstanbul", "Europe/London": "Londra", "America/New_York": "New York", "Asia/Tokyo": "Tokyo", "Australia/Sydney": "Sidney" }

export function TimeZoneConverterLab() {
  let $at = AT
  let $zones = ["Europe/Istanbul", "Europe/London", "America/New_York", "Asia/Tokyo"]
  let $moves = 0
  let $edits = 0
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* The lab-… classes are hooks for the tests. The instant is shown in UTC so it reads the same everywhere. */}
      <Badge class="lab-at">{new Date($at).toISOString().slice(0, 16)}</Badge>
      <Badge class="lab-count" tone="info">{`${$zones.length} bölge · ${$moves} hareket · ${$edits} düzenleme`}</Badge>
      <Button class="lab-sydney" size="sm" variant="ghost" on:click={() => { $zones = [...$zones.filter((z) => z !== "Australia/Sydney"), "Australia/Sydney"] }}>Sidney ekle</Button>
    </div>

    {/* .lab-tzc: the full converter.
        - bind:instant + onChange: the cursor writes the instant (epoch ms) and reports every move.
        - bind:zones + onZonesChange: add, remove and reorder write the list; a list set from outside (the button
          above) is followed too.
        - home: the reference zone; workHours / dayHours: the working band and the daylight (night is shaded).
        - step={30}: one arrow key = 30 minutes. hour12={false}, locale="tr": 24-hour Turkish times.
        - editable + nav: the search, the row tools and the day bar are on (both default true, written out).
        - cityName: our own names. labels: every text; dayShift and difference are functions of a number.
        - motion: a 250 ms glide with our easing, rows rise in and fade out in 300 ms. */}
    <TimeZoneConverter class="lab-tzc" bind:instant={$at} onChange={() => { $moves = $moves + 1 }}
      bind:zones={$zones} onZonesChange={() => { $edits = $edits + 1 }}
      home="Europe/Istanbul" workHours={[9, 18]} dayHours={[7, 20]} step={30} hour12={false} locale="tr" editable nav
      cityName={(z: string) => NAMES[z] ?? z}
      labels={{ group: "Saat dilimleri", add: "Şehir ekle…", cursor: "Saat", home: "Ev", dst: "Yaz saati", now: "Şimdi",
        previousDay: "Önceki gün", nextDay: "Sonraki gün", dayShift: (d: number) => `${d > 0 ? "+" : "−"}${Math.abs(d)} gün`,
        difference: (m: number) => (m === 0 ? "aynı saat" : `${m > 0 ? "+" : "−"}${Math.abs(m) / 60} sa`) }}
      motion={{ glide: 250, easing: "out", enter: "rise", exit: "fade", duration: 300 }} color="brand-purple" />

    {/* .lab-board: a read-only board of the same instant: no editing, no day bar, no bands, no motion, a 12-hour
        English clock. The `instant` is passed without bind, so this board follows the cursor above. */}
    <TimeZoneConverter class="lab-board" instant={$at} zones={["Europe/Istanbul", "America/New_York"]} home="Europe/Istanbul"
      editable={false} nav={false} workHours={false} dayHours={false} hour12 locale="en-US" motion={false} />
  </div>
}
