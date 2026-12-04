import { RecurrenceEditor, describeRRule, type RRule } from "march/time"
import { Badge, Button } from "march/ui"

// RecurrenceEditorLab: every RecurrenceEditor prop in one place, the full-featured reference example.
// Props used: value + setValue (bind:value), onChange, dtstart, locale, firstDay, presets (built-in names and your own
// { value, label }), custom, ends, sentence, describe, previewCount, previewFrom, renderOccurrence, labels, motion
// ({ enter, exit, duration, stagger }), color, disabled, readonly, aria-label, id, class.
// Use it to look up a prop and as the fixture RecurrenceEditorLab.test.tsx checks. The start (Tuesday 10 March 2026,
// 19:30) and the preview's first day are fixed, so the dates are the same on any day.

// Our own sentence: a special text for yearly rules, the built-in Turkish / English sentence for the rest.
// `describe` also names the preset chips, so "Yearly" would read the same everywhere.
const sentence = (rule: RRule, locale: string, start: string) => (rule.freq === "YEARLY" ? "Yılda bir, kuruluş gününde" : describeRRule(rule, locale, { dtstart: start }))

export function RecurrenceEditorLab() {
  let $rule = "FREQ=WEEKLY;BYDAY=TU,TH"
  let $changes = 0
  let $locked = false
  let $english = false
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* The lab-… classes are hooks for the tests. A rule written from outside goes straight into the editor. */}
      <Button class="lab-monthly" size="sm" on:click={() => { $rule = "FREQ=MONTHLY;BYDAY=-1FR" }}>Ayın son Cuması</Button>
      <Button class="lab-lock" size="sm" variant="ghost" on:click={() => { $locked = !$locked }}>{$locked ? "Aç" : "Kilitle"}</Button>
      <Button class="lab-lang" size="sm" variant="ghost" on:click={() => { $english = !$english }}>{$english ? "Türkçe" : "English"}</Button>
    </div>
    <Badge class="lab-log" tone="info">{`Kural: ${$rule} · değişiklik: ${$changes}`}</Badge>
    {/* RecurrenceEditor props, one idea each:
        - bind:value + onChange: the RRULE string and a callback per change made in the editor.
        - dtstart: the series' first date and time; presets ("weekly", "monthly"…) take their weekday from it.
        - previewFrom: the preview starts on this day (default: today or the start, whichever is later).
        - locale + firstDay={1}: the language of the sentence and names, weeks starting on Monday.
        - presets: built-in names in our order plus our own { value, label } chip; "custom" opens the custom part.
        - custom / ends / sentence: the three optional parts, all shown.
        - describe: our own sentence; previewCount={4}: four dates; renderOccurrence: our own date tile.
        - labels: our texts for the headings.
        - motion: tiles pop in, fade out, glide in 300 ms, 50 ms apart (motion={false} turns everything off).
        - color, disabled={$locked}, readonly={false}, aria-label, id, class. */}
    <RecurrenceEditor class="lab-rrule" id="lab-rrule" aria-label="Kulüp buluşması tekrarı" bind:value={$rule} onChange={() => { $changes = $changes + 1 }}
      dtstart="2026-03-10T19:30" previewFrom="2026-03-10" locale={$english ? "en" : "tr"} firstDay={1}
      presets={["weekdays", "weekly", "monthly", { value: "FREQ=WEEKLY;BYDAY=SA,SU", label: "Hafta sonları" }, "custom"]}
      custom ends sentence previewCount={4} describe={sentence}
      renderOccurrence={(iso: string, i: number) => <span class="lab-date">{`${i + 1}. ${iso.slice(8, 10)}.${iso.slice(5, 7)} ${iso.slice(11)}`}</span>}
      labels={{ presets: "Ne sıklıkla?", next: "Sıradaki buluşmalar", ends: "Ne zaman biter?" }}
      motion={{ enter: "pop", exit: "fade", duration: 300, stagger: 50 }} color="brand-orange"
      disabled={$locked} readonly={false} />
  </div>
}
