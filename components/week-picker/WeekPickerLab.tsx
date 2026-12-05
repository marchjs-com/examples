// WeekPickerLab: the full-featured WeekPicker example; it uses every prop at least once.
//
// Props shown here: value (bind:value), onChange, firstDay, minDays, min, max, isDisabled, locale, now, weekNumbers,
// inline, placeholder, labels, icon, calendar, onPick, name, id, disabled, readonly, required, invalid, aria-label and
// class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// WeekPickerLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { WeekPicker } from "march/time"

// A fixed clock (Wednesday 10 June 2026): the month shown and "this week" are the same everywhere and in the tests.
const NOW = () => new Date(2026, 5, 10, 12, 0)

export function WeekPickerLab() {
  let $week: string | null = "2026-W24"
  let $other: string | null = null
  let $numbers = true
  let $locked = false
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $numbers = !$numbers}>{() => ($numbers ? "Numaraları gizle" : "Numaraları göster")}</Button>
      <Button size="sm" on:click={() => $locked = !$locked}>{() => ($locked ? "Kilidi aç" : "Kilitle")}</Button>
    </div>
    <p class="lab-log" sx={{ text: "sm", color: "muted" }}>{() => `Hafta: ${$week ?? "—"} · ikinci: ${$other ?? "—"} · son olay: ${$log}`}</p>
    {/* The inline calendar, prop by prop (drawn again when weekNumbers changes, as it is read once):
        - class / aria-label: our class (the tests find it) and the group's name.
        - bind:value: the ISO week in $week; onChange on every change; onPick when a week is picked.
        - firstDay: 1 = Monday (ISO weeks); minDays: days of the new year week 1 must hold (4 = ISO 8601).
        - min / max: the allowed weeks; isDisabled: single locked weeks (week 26 here).
        - locale: names and dates; now: the clock (fixed); weekNumbers: the number column.
        - labels: the month buttons' names (and the field texts, below).
        - calendar: more props for the Calendar inside; here a dot under the 15th and no weekday row. */}
    {() => <WeekPicker class="lab-inline" aria-label="Rapor haftası" inline bind:value={$week}
      onChange={() => { $log = "değişti" }} onPick={(w: string) => { $log = `seçildi ${w}` }}
      firstDay={1} minDays={4} min="2026-W10" max="2026-W40" isDisabled={(w: string) => w === "2026-W26"}
      locale="tr" now={NOW} weekNumbers={$numbers}
      labels={{ prevMonth: "Geçen ay", nextMonth: "Gelecek ay" }}
      calendar={{ renderDay: (iso: string, d: number) => (iso.endsWith("-15") ? `${d}•` : String(d)) }} />}
    {/* The field form, prop by prop:
        - placeholder: the text while empty; icon: the field's icon; labels.choose: the popup's name;
          labels.week: "24. hafta"; labels.field: the whole field text.
        - name / id: a hidden input named "week2"; id links a Field label (its `for`).
        - disabled / readonly / required / invalid: the props every form control takes. */}
    <WeekPicker class="lab-field" value={$other} onChange={(w: string | null) => { $other = w }} firstDay={1} now={NOW}
      placeholder="Bir hafta seçin" icon="lucide:calendar-range" name="week2" id="lab-week"
      labels={{ choose: "İkinci hafta", week: (n: number) => `${n}. hafta`, field: (n: number, range: string) => `${n}. hafta: ${range}` }}
      disabled={$locked} readonly={$locked} required invalid={!$other} />
  </div>
}
