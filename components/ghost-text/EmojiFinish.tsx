import { ghostText, type GhostContext } from "march/app"
import { TextInput } from "march/ui"

// Finish the word with an emoji: the creative, minimal use of ghost text.
// ghostText(field, { suggest }) puts the behaviour on any input or textarea. `suggest` gets what is written before the
// caret and returns the rest to show faintly after it (or nothing). Tab, or → at the end, takes it; Escape drops it.
// The field's value never changes until a suggestion is taken, so typing, undo and screen readers stay normal.
//
// Our suggest is a tiny word list, no model: type "kah", "çiç" or "kedi" and see the emoji appear.

const WORDS: Record<string, string> = { kahve: "kahve ☕", çiçek: "çiçek 🌸", kedi: "kedi 🐱", deniz: "deniz 🌊", pizza: "pizza 🍕" }

// The last word before the caret, finished from the list (null: nothing to suggest).
const finish = ({ before }: GhostContext): string | null => {
  const last = before.match(/(\S+)$/)?.[1]?.toLocaleLowerCase("tr")
  const word = last && Object.keys(WORDS).find((w) => w.startsWith(last))
  return last && word ? WORDS[word]!.slice(last.length) : null
}

export function EmojiFinish() {
  // `ref` gives us the real <input>. ghostText returns a stop function; it is also removed with the component, so
  // nothing needs cleaning up here. debounce 0: ask at once (the list is local and instant).
  return <TextInput ariaLabel="Mesaj" placeholder="kah, çiç, kedi, deniz…"
    ref={(el: HTMLInputElement) => ghostText(el, { suggest: finish, debounce: 0 })} />
}
