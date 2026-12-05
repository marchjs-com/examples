// NoteDraft: the smallest useful UnsavedChangesBar — a sticky note you edit; while the text differs from the saved one
// a bar under it says so and offers Discard and Save.
//
// What it shows:
// - The bar only needs a count: here 1 while the draft differs from the saved text, 0 otherwise. It slides in when the
//   count leaves 0 and away when it comes back (the motion engine; reduced motion shows and hides it without movement).
// - onSave / onDiscard are yours: Save copies the draft into the saved text, Discard copies the saved text back.
// - placement="inline" keeps the bar in the flow under the note instead of floating over the page.
// - While the note is unsaved, closing the tab asks first: the bar registers with march/managers/dirty by itself.
// - Ctrl + S (⌘ + S on a Mac) saves too, also while the cursor is in the note.
// When to use it: any editor of one thing with an explicit save (a note, a bio, a template).
import { Textarea } from "march/ui"
import { UnsavedChangesBar } from "march/settings"

export function NoteDraft() {
  // The saved text and the draft being edited.
  let $saved = "Süt, ekmek, iki limon 🍋"
  let $draft = $saved
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "22rem" }}>
    {/* The note: a Textarea bound to the draft, on a yellow paper made from theme tokens. */}
    <div sx={{ p: 3 }} style={{ borderRadius: "4px 4px 18px 4px", background: "color-mix(in oklab, var(--m-brand-gold) 35%, var(--m-surface))", transform: "rotate(-1deg)" }}>
      <Textarea aria-label="Not" rows={4} bind:value={$draft} />
    </div>
    {/* count: 1 while the draft differs. labels.message writes our own sentence (it gets the count). */}
    <UnsavedChangesBar placement="inline" count={() => ($draft === $saved ? 0 : 1)}
      onSave={() => { $saved = $draft }} onDiscard={() => { $draft = $saved }}
      labels={{ message: () => "Not değişti" }} />
  </div>
}
