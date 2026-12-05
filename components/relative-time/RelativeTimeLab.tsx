// RelativeTimeLab: the full-featured RelativeTime example; it uses every prop at least once.
//
// Props shown here: date, now, numeric, format, minUnit, maxUnit, absoluteAfter, absoluteFormat, tip, tipFormat,
// timeZone, locale, formatter, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// RelativeTimeLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { RelativeTime } from "march/time"
import { animate } from "march/motion"

const MIN = 60 * 1000, HOUR = 60 * MIN, DAY = 24 * HOUR
// A fixed clock that the buttons move: the texts are the same on every machine and in the tests.
const START = Date.UTC(2026, 5, 15, 9, 0)

export function RelativeTimeLab() {
  let $now = START
  let $always = false
  let $short = false
  let $own = false
  let $roll = true
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $now += MIN}>+1 dk</Button>
      <Button size="sm" on:click={() => $now += HOUR}>+1 saat</Button>
      <Button size="sm" on:click={() => $now += DAY}>+1 gün</Button>
      <Button size="sm" on:click={() => $always = !$always}>{() => ($always ? "Sözcükle" : "Hep sayı")}</Button>
      <Button size="sm" on:click={() => $short = !$short}>{() => ($short ? "Uzun" : "Kısa")}</Button>
      <Button size="sm" on:click={() => $roll = !$roll}>{() => ($roll ? "Dönmesin" : "Dönsün")}</Button>
      <Button size="sm" on:click={() => $own = !$own}>{() => ($own ? "Hazır hareket" : "Kendi hareketim")}</Button>
    </div>
    {/* The main time, prop by prop:
        - class: our class (the tests find it by it).
        - date: the moment (3 minutes before the start); now: the clock, a function (here our $now, moved by buttons;
          in an app, server time like () => Date.now() + offset).
        - numeric: "auto" ("dün") or "always" ("1 gün önce"); format: "long" | "short" | "narrow" words.
        - minUnit / maxUnit: the units used ("second" … "year"); here up to weeks.
        - absoluteAfter: farther than this (10 days) a date is shown; absoluteFormat: that date's format.
        - tip: "title" (native hint), "tooltip" or false; tipFormat: the full date's format; timeZone: of the dates.
        - locale: the words' language.
        - motion: true rolls the number, false changes it at once, a function plays your own: ours lifts the new number
          in with march/motion's animate (reduced motion is honoured). */}
    <p sx={{ text: "lg" }}>Son kayıt: <RelativeTime class="lab-rel" date={START - 3 * MIN} now={() => $now}
      numeric={() => ($always ? "always" : "auto")} format={() => ($short ? "short" : "long")}
      minUnit="second" maxUnit="week" absoluteAfter={10 * DAY} absoluteFormat={{ day: "numeric", month: "long", year: "numeric" }}
      tip="title" tipFormat={{ dateStyle: "full", timeStyle: "short" }} timeZone="Europe/Istanbul" locale="tr"
      motion={() => ($own ? (el: HTMLElement) => animate(el, { opacity: [0, 1], transform: ["translateY(6px)", "none"] }, { duration: 220 }) : $roll)} /></p>
    {/* formatter: your own text for a distance (return null for the default): here "az önce" under a minute. */}
    <p>Kendi metni: <RelativeTime class="lab-own" date={START} now={() => $now} locale="tr"
      formatter={(d: Date, n: Date, parts: { unit: string } | null) => (parts && parts.unit === "second" ? "az önce" : null)} /></p>
  </div>
}
