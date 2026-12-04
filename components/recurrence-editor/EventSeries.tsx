import { RecurrenceEditor, expandRRule, describeRRule } from "march/time"
import { Button, Card, TextInput, DatePicker, Field } from "march/ui"

// A HADİ event series in İzmir: the Sunday run on the Kordon, every week for twelve weeks. The organizer types the
// title, picks the first date and the rule; "Seriyi oluştur" expands the rule into dates with the pure helper
// expandRRule, which is what your server would store as single events.
// Use this composition for any repeating thing that becomes real entries: classes, meetups, shifts, payments.

export function EventSeries() {
  let $title = "Kordon'da Pazar koşusu"
  let $start = "2026-12-06"
  let $rule = "FREQ=WEEKLY;BYDAY=SU;COUNT=12"
  let $saved = ""
  // The pure helpers need no component: expandRRule(rule, dtstart, { limit }) gives the dates as ISO strings,
  // describeRRule(rule, locale, { dtstart }) the sentence ("Her hafta Pazar, 12 kez").
  const save = () => {
    const dates = expandRRule($rule, `${$start}T08:00`, { limit: 52 })
    $saved = `“${$title}”: ${dates.length} etkinlik oluşturuldu (${describeRRule($rule, "tr", { dtstart: $start })}). İlki ${dates[0] ?? "—"}, sonuncusu ${dates[dates.length - 1] ?? "—"}.`
  }
  // RecurrenceEditor props:
  // - bind:value: the RRULE string.
  // - dtstart: the series' first date and time. It reads `$start`, so picking another first date moves the presets
  //   ("weekly on Sunday" becomes "weekly on Monday") and the preview at once.
  // - previewCount={4}: the next four dates under the sentence.
  // - aria-label: the name of the whole group of controls.
  // Keyboard: presets and month modes are radio groups, the weekdays a checkbox group, the end a segmented control.
  return <Card title="Yeni etkinlik serisi" subtitle="HADİ İzmir">
    <div sx={{ flex: "col", gap: 3 }}>
      <Field label="Etkinlik adı"><TextInput bind:value={$title} /></Field>
      <Field label="İlk tarih"><DatePicker bind:value={$start} /></Field>
      <RecurrenceEditor bind:value={$rule} dtstart={`${$start}T08:00`} previewCount={4} aria-label="Tekrar" />
      <Button variant="primary" on:click={save}>Seriyi oluştur</Button>
      <span sx={{ color: "muted", text: "sm" }}>{$saved}</span>
    </div>
  </Card>
}
