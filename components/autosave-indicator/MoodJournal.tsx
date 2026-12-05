// MoodJournal: a playful AutosaveIndicator — a one-line mood diary that saves itself while you pick and type.
//
// What it shows:
// - autosave(value, save, options) watches a value (here the mood and the note together) and calls `save` after
//   `delay` ms without changes. The first value counts as already saved.
// - <AutosaveIndicator autosave={…}> reads the helper's state: "Kaydedilmemiş değişiklikler", "Kaydediliyor…",
//   "Kaydedildi · az önce". There is no Save button at all.
// When to use it: small personal tools where losing a word would hurt more than an extra request.
import { AutosaveIndicator, autosave } from "march/entry"
import { TextInput, Button } from "march/ui"

const MOODS = ["😀", "🙂", "😐", "😔", "😤"]
// Our pretend storage: half a second per save.
const store = (entry: { mood: string; note: string }) => new Promise((r) => setTimeout(r, 500, entry))

export function MoodJournal() {
  let $mood = "🙂"
  let $note = ""
  // The value is an accessor that reads both signals, so a change of either one counts.
  const saving = autosave(() => ({ mood: $mood, note: $note }), store, {
    delay: 700,
    // two objects built by the accessor are never ===: compare their content instead
    equals: (a, b) => a.mood === b.mood && a.note === b.note,
  })
  return <div sx={{ flex: "col", gap: 2, p: 4 }} style={{ maxWidth: "24rem", borderRadius: "16px", background: "var(--m-surface-2)" }}>
    <div sx={{ flex: "row", gap: 1 }} role="group" aria-label="Bugünkü ruh hâli">
      {MOODS.map((m) => <Button size="sm" variant={() => ($mood === m ? "primary" : "ghost")} pressed={() => $mood === m} on:click={() => $mood = m}>{m}</Button>)}
    </div>
    <TextInput bind:value={$note} placeholder="Bugün neler oldu?" aria-label="Not" />
    <AutosaveIndicator autosave={saving} />
  </div>
}
