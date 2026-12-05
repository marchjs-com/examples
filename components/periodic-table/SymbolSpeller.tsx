// SymbolSpeller: the smallest fun PeriodicTable — can your name be written with element symbols? Type a word; if it
// splits into symbols ("Bacon" → Ba Co N), those elements light up and the rest of the table dims.
//
// What it shows:
// - `highlight` takes a list of atomic numbers (or a test function); everything else dims. It is a function of our
//   signal here, so the table follows every key press.
// - `compact`: symbols only, smaller cells, so the whole table fits beside a text field.
// - `search={false}` and `legend={false}`: our own text field is the only control; `detail={false}`: no card opens.
// - `elements()` (exported next to the component) gives every element's symbol and number for our own logic.
// - Motion: the cells wave in on first show; reduced motion (or motion="none") shows them at once.
// When to use it: a science-fair stand, a chemistry club's welcome page, a name-badge game.
import { PeriodicTable, elements } from "march/calc"
import { TextInput } from "march/ui"

// Symbol (lower case) → atomic number, built once.
const BY_SYMBOL = new Map(elements().map((e) => [e.symbol.toLowerCase(), e.number] as const))

// Split a word into element symbols (one or two letters each). Returns the atomic numbers, or null when it cannot be
// done. A small search: try a two-letter symbol first, then a one-letter one, and back off when the rest fails.
function spell(word: string): number[] | null {
  const w = word.toLowerCase().replace(/[^a-z]/g, "")
  if (!w) return null
  const go = (i: number): number[] | null => {
    if (i === w.length) return []
    for (const len of [2, 1]) {
      const z = BY_SYMBOL.get(w.slice(i, i + len))
      if (z == null || i + len > w.length) continue
      const rest = go(i + len)
      if (rest) return [z, ...rest]
    }
    return null
  }
  return go(0)
}

export function SymbolSpeller() {
  let $word = "Bacon"
  const found = () => spell($word)
  const symbols = () => (found() ?? []).map((z) => elements()[z - 1]?.symbol ?? "").join(" · ")
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <TextInput bind:value={$word} aria-label="Bir kelime yaz" placeholder="ör. Bacon, Cohen, Neon" />
      {/* role="status": screen readers hear the result of every word. */}
      <p sx={{ text: "sm", color: "muted" }} role="status">
        {() => (found() ? `Element simgeleriyle: ${symbols()}` : "Bu kelime simgelere bölünemiyor; başka bir kelime dene.")}
      </p>
    </div>
    {/* An empty highlight list dims every cell, so an unspellable word visibly "fails". */}
    <PeriodicTable compact search={false} legend={false} detail={false} highlight={() => found() ?? []}
      labels={{ label: "Simge yazıcı tablosu" }} />
  </div>
}
