// FruitBasket: a creative, simple GroupedList. Fruits grouped by colour, each colour a folding section with a count.
//
// What it shows and why: `groupBy` is any function from an item to a group key — here the fruit's colour, so the
// colours become sticky headers. The default grouping (no groupBy) would be the first letter of each title. Headers
// fold their group on a click; the rows slide back in when it opens. `groupTitle` draws the header: a colour dot and
// the colour's name.
// Keyboard: one Tab stop; the arrow keys walk headers and rows; Enter or Space on a header folds it.
import { GroupedList } from "march/workspace"

const FRUITS = [
  { id: "1", title: "Çilek", color: "Kırmızı" }, { id: "2", title: "Kiraz", color: "Kırmızı" }, { id: "3", title: "Nar", color: "Kırmızı" },
  { id: "4", title: "Muz", color: "Sarı" }, { id: "5", title: "Limon", color: "Sarı" }, { id: "6", title: "Ayva", color: "Sarı" },
  { id: "7", title: "Kivi", color: "Yeşil" }, { id: "8", title: "Yeşil elma", color: "Yeşil" },
  { id: "9", title: "Böğürtlen", color: "Mor" }, { id: "10", title: "Mor üzüm", color: "Mor" },
]
// The dot colour of each group, from the theme's colour tokens.
const DOT: Record<string, string> = { Kırmızı: "var(--m-danger)", Sarı: "var(--m-warning)", Yeşil: "var(--m-success)", Mor: "var(--m-brand-purple)" }

export function FruitBasket() {
  return <div sx={{ p: 4 }} style={{ maxWidth: "24rem" }}>
    {/* groupBy: the group key; groupOrder "none" keeps the colours in the order they first appear.
        groupTitle: our own header content (a dot and the name); the count Badge is added after it. */}
    <GroupedList items={FRUITS} groupBy={(f) => f.color} groupOrder="none"
      groupTitle={(id) => <span sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
        <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: DOT[id] }} />{id}
      </span>} />
  </div>
}
