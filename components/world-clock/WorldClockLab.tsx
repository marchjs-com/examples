// WorldClockLab: the full-featured WorldClock example; it uses every prop at least once.
//
// Props shown here: zones + setZones (through bind:zones), variant, layout, hour12, seconds, reference, time, editable,
// size, labels (same, tomorrow, yesterday, add, remove, day, night, label), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// WorldClockLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { WorldClock, zoneDiff, type WorldZone } from "march/time"
import { Segmented, Toggle, Slider, Button } from "march/ui"

// A fixed instant: 5 December 2026, 22:30 UTC. In Istanbul it is already 01:30 on the 6th, in New York 17:30 on the
// 5th, so "Yesterday" and "Tomorrow" both show. A fixed time also keeps the Lab's test independent of the real clock.
const AT = Date.UTC(2026, 11, 5, 22, 30, 0)

type Variant = "analog" | "digital" | "flip"
type Layout = "grid" | "list"

export function WorldClockLab() {
  // Everything the panel changes, as signals.
  let $zones: WorldZone[] = ["Europe/Istanbul", "America/New_York", { zone: "Asia/Tokyo", label: "Tokyo ofisi" }]
  let $variant: Variant = "digital"
  let $layout: Layout = "grid"
  let $hour12 = false
  let $seconds = false
  let $frozen = true
  let $editable = true
  let $still = false
  let $size = 110
  // zoneDiff gives the same { hours, days } the cards write; handy for your own texts.
  const tokyo = zoneDiff("Asia/Tokyo", "Europe/Istanbul", AT)
  return <div class="lab-wclock-root" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Görünüm" bind:value={$variant}
        options={[{ value: "analog", label: "Kadran" }, { value: "digital", label: "Rakam" }, { value: "flip", label: "Kart" }]} />
      <Segmented size="sm" aria-label="Düzen" bind:value={$layout} options={[{ value: "grid", label: "Izgara" }, { value: "list", label: "Liste" }]} />
      <Toggle label="12 saat" bind:value={$hour12} />
      <Toggle label="Saniye" bind:value={$seconds} />
      <Toggle label="Saati dondur" bind:value={$frozen} />
      <Toggle label="Düzenlenebilir" bind:value={$editable} />
      <Toggle label="Hareketsiz" bind:value={$still} />
    </div>
    <div style={{ maxWidth: "18rem" }}>
      <Slider aria-label="Kadran boyutu" min={70} max={160} step={10} bind:value={$size} format={(v: number) => `${v} px`} />
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Şehir sayısı: ${$zones.length} · Tokyo farkı (zoneDiff): +${tokyo.hours} sa`}</p>
    {/* The props, group by group:
        - zones / bind:zones: plain zones or { zone, label }; editable writes removals and additions back to $zones.
        - variant: "analog" dials (size = the dial's px), "digital" digits, "flip" cards. layout: "grid" or "list".
        - hour12 / seconds: the time format (seconds default on for analog and flip, off for digital).
        - reference: the zone the "+6 h" difference is counted from (default: the device's zone).
        - time: a fixed instant (here AT while "Saati dondur" is on); without it the clocks tick every second.
        - labels: every text; remove is a function of the city name (the × button's accessible name).
        - motion: false / "none" stops the hand spring and the pop-in; reduced motion does the same by itself.
        - class: our class on the root (the tests find the Lab by it).
        The face and the ticking are chosen when a city is drawn, so the block below redraws the clock when the
        variant or the frozen switch changes; the other props are live. */}
    {() => {
      const variant = $variant
      const frozen = $frozen
      return <WorldClock class="lab-wclock" bind:zones={$zones} variant={variant} layout={() => $layout}
        hour12={() => $hour12} seconds={() => $seconds} reference="Europe/Istanbul"
        time={frozen ? AT : undefined} editable={() => $editable} size={() => $size}
        motion={() => ($still ? "none" : true)}
        labels={{ same: "Aynı saat", tomorrow: "Yarın", yesterday: "Dün", add: "Şehir ekle", remove: (city: string) => `${city} kaldır`, day: "Gündüz", night: "Gece", label: "Laboratuvar saatleri" }} />
    }}
    <Button size="sm" variant="ghost" on:click={() => { $zones = ["Europe/Istanbul", "America/New_York", { zone: "Asia/Tokyo", label: "Tokyo ofisi" }] }}>Şehirleri sıfırla</Button>
  </div>
}
