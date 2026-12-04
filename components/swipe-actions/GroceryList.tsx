// GroceryList: a creative, simple SwipeActions. A shopping list: swipe right to drop an item in the basket, swipe left
// to remove it from the list.
//
// What it shows and why: the two sides of a row are two lists of actions. `leading` is revealed by swiping toward the
// end, `trailing` by swiping the other way. A swipe all the way through runs the outermost action at once, so the
// common case needs no tap on a button. Each row is a SwipeActions around a plain ListRow.
import { ListRow, Badge } from "march/ui"
import { SwipeActions } from "march/touch"
import { check, trash } from "march/icons"

export function GroceryList() {
  // The items; `done` means "in the basket".
  let $items = [
    { id: 1, name: "Simit", done: false },
    { id: 2, name: "Beyaz peynir", done: false },
    { id: 3, name: "Domates", done: true },
    { id: 4, name: "Zeytin", done: false },
  ]
  // Flip one item's `done` flag by id (makes a new array so the list updates).
  const toggle = (id: number) => { $items = $items.map((x) => (x.id === id ? { ...x, done: !x.done } : x)) }
  return <div sx={{ flex: "col", gap: 1 }}>
    {/* The list is a function, so it is rebuilt whenever the items change. For each item:
        - leading: one action (label, icon, a color token); its text changes with the item's state, and onSelect runs
          when it is tapped or when a full swipe reaches it.
        - trailing: one `destructive` action (drawn in the danger color) that removes the item.
        - The ListRow inside is the content; a "sepette" badge shows on rows that are in the basket. */}
    {() => $items.map((it) => <SwipeActions
      leading={[{ label: it.done ? "Geri al" : "Sepette", icon: check, color: "success", onSelect: () => toggle(it.id) }]}
      trailing={[{ label: "Çıkar", icon: trash, destructive: true, onSelect: () => { $items = $items.filter((x) => x.id !== it.id) } }]}>
      <ListRow title={it.name} trail={it.done ? <Badge tone="success">sepette</Badge> : null} />
    </SwipeActions>)}
    {/* A summary line that counts the items in the basket. */}
    <span sx={{ text: "sm", color: "muted" }}>{() => `${$items.filter((x) => x.done).length} / ${$items.length} sepette`}</span>
  </div>
}
