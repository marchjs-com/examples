// MonthPickerLab: the full-featured MonthPicker example; it uses every prop at least once.
//
// Props shown here: value (bind:value), onChange, view, min, max, isDisabled, locale, now, inline, monthFormat, format,
// placeholder, labels, icon, prevIcon, nextIcon, renderCell, onPick, motion, name, id, disabled, readonly, required,
// invalid, aria-label and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// MonthPickerLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { MonthPicker } from "march/time"
import { animate } from "march/motion"

// A fixed clock: the "this month" ring and the starting year are the same on every machine and in the tests.
const NOW = () => new Date(2026, 5, 15, 12, 0)
// Months with a payment due get a dot under their name (renderCell).
const DUE = new Set(["2026-03", "2026-07", "2026-11"])

export function MonthPickerLab() {
  let $month: string | null = "2026-03"
  let $year: string | null = "2026"
  let $years = false   // view="year" for the second picker
  let $own = false     // our own year-change motion instead of the built-in slide
  let $locked = false  // disabled + readonly demo
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $own = !$own}>{() => ($own ? "Hazır kayma" : "Kendi hareketim")}</Button>
      <Button size="sm" on:click={() => $locked = !$locked}>{() => ($locked ? "Kilidi aç" : "Kilitle")}</Button>
      <Button size="sm" on:click={() => $years = !$years}>{() => ($years ? "Ay görünümü" : "Yıl görünümü")}</Button>
    </div>
    <p class="lab-log" sx={{ text: "sm", color: "muted" }}>{() => `Ay: ${$month ?? "—"} · Yıl: ${$year ?? "—"} · son olay: ${$log}`}</p>
    {/* The inline picker, prop by prop:
        - class: our class (the tests find the picker by it); aria-label: the grid group's name.
        - bind:value: "YYYY-MM" in $month; onChange runs on every change, onPick only when a month is picked.
        - inline: the panel alone, always visible (no field, no popup).
        - now: the clock (fixed here). min / max: the range; isDisabled: single blocked months (August here).
        - locale: names and digits; monthFormat: "short" | "long" | "numeric" names in the grid.
        - labels: every text (the arrow buttons' names, the year button's name, the panel's name).
        - prevIcon / nextIcon: our own arrow content.
        - renderCell: the cell's content; here the name plus a dot for months with a payment due.
        - motion: "slide" (default), "fade", false, or (grid, direction) => playback. Ours fades the grid in from the
          side it came from with march/motion's animate, which honours reduced motion. */}
    <MonthPicker class="lab-inline" aria-label="Ödeme ayı" inline bind:value={$month}
      onChange={() => { $log = "değişti" }} onPick={(m: string) => { $log = `seçildi ${m}` }}
      now={NOW} min="2025-06" max="2027-06" isDisabled={(m: string) => m.endsWith("-08")}
      locale="tr" monthFormat="short"
      labels={{ previousYear: "Geçen yıl", nextYear: "Gelecek yıl", previousYears: "Önceki on yıl", nextYears: "Sonraki on yıl", pickYear: "Yıl seç", choose: "Ödeme ayı" }}
      prevIcon="‹" nextIcon="›"
      renderCell={(m: string, name: string) => <span sx={{ flex: "col" }} style={{ alignItems: "center" }}>{name}{DUE.has(m) ? <span aria-hidden="true">•</span> : null}</span>}
      motion={() => ($own ? (grid: HTMLElement, dir: 1 | -1) => animate(grid, { opacity: [0, 1], transform: [`translateY(${dir * 12}px)`, "none"] }, { duration: 240 }) : "slide")} />
    {/* The field picker for a year (or a month), prop by prop:
        - view: "year" picks a year ("2026") from a decade grid; "month" a month.
        - format: the field's own text; placeholder: the text while empty; icon: the field's icon.
        - name / id: a hidden input named "year" carries the value in a form; id links a Field label (its `for`).
        - disabled / readonly / required / invalid: the props every form control takes. */}
    {() => <MonthPicker class="lab-field" view={$years ? "year" : "month"} value={$year} onChange={(v: string | null) => { $year = v }}
      format={(v: string) => (v.length === 4 ? `${v} mali yılı` : v)} placeholder="Mali yıl seçin" icon="lucide:landmark"
      name="year" id="lab-year" now={NOW} disabled={$locked} readonly={$locked} required invalid={!$year} />}
  </div>
}
