import { RecurrenceEditor } from "march/time"

// A watering schedule for a potted plant: pick every how many days, and the sentence and the next watering days follow.
// The smallest RecurrenceEditor: no presets, no end, only the "every N days / weeks…" part and the preview.
// Use a trimmed editor like this when a full calendar rule would be too much: reminders, chores, medication.

export function PlantWatering() {
  // The value is an RRULE string (RFC 5545), the format calendars understand: here "every 3 days".
  let $rule = "FREQ=DAILY;INTERVAL=3"
  // RecurrenceEditor props:
  // - bind:value: the rule; every change writes a new RRULE string.
  // - presets={false}: no preset chips; `custom` keeps the custom part (every N + unit) open.
  // - ends={false}: a plant is watered forever, so no end part.
  // - previewCount={5}: the next five dates; with no dtstart the series starts today.
  // - color: the theme token of the chips and the date tiles.
  // The sentence under the controls ("Her 3 günde bir") is a polite live region: a change is read out once.
  // Motion: a section that opens and the sentence rise in, the date tiles glide to their new places; motion={false}
  // turns it all off.
  return <div sx={{ flex: "col", gap: 2 }}>
    <span sx={{ text: ["lg", "bold"] }}>🪴 Monstera ne zaman sulanır?</span>
    <RecurrenceEditor bind:value={$rule} presets={false} custom ends={false} previewCount={5} color="brand-green" aria-label="Sulama sıklığı" />
  </div>
}
