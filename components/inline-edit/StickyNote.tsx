// StickyNote: the smallest useful InlineEdit — a yellow sticky note whose title and text you edit right where they are.
//
// What it shows:
// - InlineEdit shows a value as plain text; a click (or Tab to it and Enter / F2) turns it into an editor on the same
//   spot. Enter saves, Escape cancels, clicking elsewhere saves (the default `blur="save"`).
// - `bind:value` keeps our signal and the shown text in step; there is no onSave here, so the value is written at once.
// - `editor="textarea"` gives several lines: plain Enter makes a new line there, Ctrl / ⌘ + Enter saves.
// When to use it: settings or cards where a value is read far more often than it is changed (titles, names, notes).
import { InlineEdit } from "march/entry"

export function StickyNote() {
  // The note's two values: each InlineEdit writes its own signal through bind:value.
  let $title = "Pazar planı"
  let $body = "Kahvaltı 🍳\nPazar yeri\nAkşam: kitap kulübü"
  return <div sx={{ flex: "col", gap: 1, p: 4 }}
    style={{ width: "18rem", background: "color-mix(in oklab, var(--m-brand-gold) 35%, var(--m-surface))", borderRadius: "4px 4px 18px 4px", transform: "rotate(-1.5deg)", boxShadow: "var(--m-shadow-3)" }}>
    {/* The title: a one-line editor (TextInput, the default). `label` names it for screen readers ("Başlık: Pazar
        planı") and names the editor too; `placeholder` is shown when the title is emptied. */}
    <InlineEdit bind:value={$title} label="Başlık" placeholder="Başlıksız not" />
    {/* The body: several lines. The text keeps its line breaks when shown, and the editor grows with its content. */}
    <InlineEdit bind:value={$body} label="Not" editor="textarea" placeholder="Bir şey yazın…" />
  </div>
}
