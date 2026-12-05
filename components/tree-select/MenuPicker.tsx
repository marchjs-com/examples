// MenuPicker: the smallest useful TreeSelect — pick tonight's dish from a café menu grouped by course.
//
// What it shows:
// - `nodes` is a tree of `{ id, label, children }` (the same nodes TreeView draws). The field opens a panel with the
//   tree; a click (or Enter / Space on the highlighted row) picks a dish and closes the panel.
// - `leavesOnly`: a course ("Tatlılar") only opens and closes, it is never the answer.
// - On opening, the tree is already expanded to the picked dish and scrolled to it; the filter at the top keeps the
//   path to every match ("bak" → Tatlılar › Baklava).
// When to use it: one choice from a grouped list that is too long or too deep for a plain select.
import { TreeSelect } from "march/entry"

const MENU = [
  { id: "breakfast", label: "Kahvaltı", icon: "🍳", children: [{ id: "menemen", label: "Menemen" }, { id: "simit", label: "Simit tabağı" }] },
  { id: "mains", label: "Ana yemekler", icon: "🍲", children: [{ id: "manti", label: "Mantı" }, { id: "kofte", label: "Izgara köfte" }, { id: "dolma", label: "Zeytinyağlı dolma" }] },
  { id: "sweets", label: "Tatlılar", icon: "🍮", children: [{ id: "baklava", label: "Baklava" }, { id: "sutlac", label: "Sütlaç" }, { id: "kunefe", label: "Künefe", disabled: true }] },
]

export function MenuPicker() {
  // The value: one id (or null). bind:value writes it back.
  let $dish: string | null = "manti"
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "22rem" }}>
    {/* labels.placeholder is the text while nothing is picked; Künefe is disabled (sold out): it shows but cannot be picked */}
    <TreeSelect nodes={MENU} bind:value={$dish} leavesOnly aria-label="Yemek" labels={{ placeholder: "Bir yemek seçin", search: "Menüde ara" }} />
    <p sx={{ text: "sm", color: "muted" }}>{() => ($dish ? `Sipariş: ${$dish}` : "Henüz seçilmedi")}</p>
  </div>
}
