// TripJournal: the creative-but-minimal BlockNotes example.
//
// What it shows: a travel journal page that starts from Markdown. Write under the headings, type "/" on an empty line
// for the block list (a to-do, a callout, a toggle…), or start a line with "- ", "1. ", "[] ", "> " and it turns
// into that block. Drag the ⋮⋮ handle to reorder.
// When to use this pattern: notes, journals, meeting minutes, a knowledge-base article: text that is more than one
// field but less than a document layout.
// BlockNotes only needs content: `markdown` to start from, or `blocks` (a JSON list) for your saved data.
//
// Animation: new blocks rise in, removed ones collapse, reordered ones glide, a ticked to-do pops; all on the motion
// engine (reduced motion and "Stop all" apply, motion={false} turns them off).
// Keyboard: Escape selects the block, Alt+Shift+↑/↓ moves it, Ctrl+Z undoes.
import { BlockNotes } from "march/office"

const PAGE = `# Kapadokya, üç gün

## 1. gün: Göreme

Sabah balonları izledik; gökyüzü bir anda renklendi.

- [x] Gün doğumu
- [ ] Açık hava müzesi

> Peri bacaları yakından çok daha büyük.

## 2. gün: Ihlara vadisi
`

export function TripJournal() {
  // markdown is read once; after that the page is the editor's (bind:blocks would keep it in your own signal).
  return <BlockNotes markdown={PAGE} placeholder="Bir şeyler yazın ya da '/' ile blok seçin" />
}
