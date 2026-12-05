// TimeZonePickerLab: the full-featured TimeZonePicker example; it uses every prop at least once.
//
// Props shown here: value (bind:value), onChange, locale, now, hour12, zones, recent, maxRecent, remember, detect,
// detectIcon, flags, showNow, cityName, renderZone, placeholder, labels, onPick, name, id, disabled, readonly,
// required, invalid, aria-label and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// TimeZonePickerLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { TimeZonePicker } from "march/time"

// A fixed instant (15 June 2026, 09:00 UTC): offsets and local times are the same on every machine and in the tests.
const AT = Date.UTC(2026, 5, 15, 9, 0)
// The zones this Lab offers (a short list keeps the example readable; leave `zones` out for every zone).
const ZONES = ["Europe/Istanbul", "Europe/London", "Europe/Berlin", "America/New_York", "Asia/Tokyo", "Asia/Kolkata", "Australia/Sydney"]

export function TimeZonePickerLab() {
  let $zone: string | null = "Europe/Istanbul"
  let $own = false     // our own row drawing
  let $locked = false
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "30rem" }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $own = !$own}>{() => ($own ? "Hazır satırlar" : "Kendi satırım")}</Button>
      <Button size="sm" on:click={() => $locked = !$locked}>{() => ($locked ? "Kilidi aç" : "Kilitle")}</Button>
    </div>
    <p class="lab-log" sx={{ text: "sm", color: "muted" }}>{() => `Dilim: ${$zone ?? "—"} · son olay: ${$log}`}</p>
    {/* Prop by prop (props written with $signals stay live: "Kendi satırım" and "Kilitle" reach the picker at once):
        - class / aria-label / id / name: our class, the field's name, an id for a Field label (its `for`), a form field name.
        - value / onChange: the IANA id in $zone (bind:value={$zone} does the same in one prop); onPick when a zone is chosen (list or Detect).
        - locale / hour12 / now: the language, the 24-hour clock and a fixed instant for offsets and times.
        - zones: only these zones; recent / maxRecent: the picks shown on top (at most 3 here).
        - remember: false keeps recent picks in memory only (a string would be the device storage key).
        - detect: a function returning the zone to use (here always Kolkata, so the test knows it); detectIcon: its icon.
        - flags / showNow: the country flags and the "UTC+3 · 12:00" at the field's end.
        - cityName: our own name for a zone; renderZone: our own row; placeholder and labels: every text.
        - disabled / readonly / required / invalid: the props every form control takes. */}
    {() => <TimeZonePicker class="lab-tzp" aria-label="Çalışma saat dilimi" id="lab-zone" name="zone"
      value={$zone} onChange={(z: string | null) => { $zone = z; $log = "değişti" }} onPick={(z: string) => { $log = `seçildi ${z}` }}
      locale="tr" hour12={false} now={() => AT} zones={ZONES} recent={["Asia/Tokyo"]} maxRecent={3} remember={false}
      detect={() => "Asia/Kolkata"} detectIcon="lucide:locate-fixed" flags showNow
      cityName={(z: string) => (z === "Europe/Istanbul" ? "İstanbul (merkez)" : z.split("/").pop()!.replace(/_/g, " "))}
      renderZone={$own ? (o: { label: string; offsetText: string; time: string }) => <span>{`${o.label} — ${o.offsetText} — ${o.time}`}</span> : undefined}
      placeholder="Şehir, ülke ya da fark"
      labels={{ detect: "Bulunduğum dilim", recent: "Son kullanılanlar", other: "Diğer", noResults: "Böyle bir dilim yok" }}
      disabled={$locked} readonly={$locked} required invalid={!$zone} />}
  </div>
}
