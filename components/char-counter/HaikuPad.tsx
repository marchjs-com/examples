// HaikuPad: a playful CharCounter — write a haiku in Turkish, and each line counts its syllables (5, 7, 5).
//
// What it shows:
// - `count` can be your own measure: in Turkish every syllable has exactly one vowel, so counting vowels counts
//   syllables. CharCounter calls our function with the line's text and shows "4 / 5", warning near and "-1" over.
// - `value` is an accessor (`() => $lines[i]`): the counter follows the field without wrapping it.
// When to use it: any limit that is not plain letters — syllables, hashtags, lines, list items.
import { CharCounter } from "march/entry"
import { TextInput } from "march/ui"

// one vowel = one syllable in Turkish
const syllables = (text: string) => (text.toLocaleLowerCase("tr").match(/[aeıioöuü]/g) ?? []).length
const PLAN = [5, 7, 5]

export function HaikuPad() {
  let $lines = ["Sabah sisinde", "bir martı süzülüyor", "deniz uyanır"]
  const set = (i: number, v: string) => { $lines = $lines.map((l, j) => (j === i ? v : l)) }
  return <div sx={{ flex: "col", gap: 2, p: 4 }} style={{ maxWidth: "26rem", borderRadius: "16px", background: "var(--m-surface-2)" }}>
    {PLAN.map((max, i) => <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
      <TextInput value={$lines[i]} onChange={(v: string) => set(i, v)} aria-label={`${i + 1}. dize`} />
      {/* max: this line's syllables; warnAt={1}: no warning before the limit, only "over" (a haiku line is exact). */}
      <CharCounter value={() => $lines[i]} max={max} count={syllables} warnAt={1} labels={{ total: (n: number, m: number) => `${n} / ${m} hece` }} />
    </div>)}
    <p sx={{ text: "sm", color: "muted" }}>{() => ($lines.every((l, i) => syllables(l) === PLAN[i]) ? "Tam bir haiku 🌸" : "Hece sayıları 5 · 7 · 5 olmalı")}</p>
  </div>
}
