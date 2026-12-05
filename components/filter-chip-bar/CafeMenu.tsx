// CafeMenu: a creative, simple FilterChipBar. A café menu where diet chips ("Vegan", "Glutensiz"…) narrow the drinks
// and cakes shown under them.
//
// What it shows and why: a few on / off chips are the fastest way to narrow a short list — one tap, no dialog. Each
// chip carries a count, so people see before tapping how much is left. With several chips on, an item must match all
// of them (that is this example's rule, written below; FilterChipBar only holds the selection).
// Keyboard: the chips are one Tab stop; the arrow keys move between them and Space / Enter turns one on or off.
import { FilterChipBar } from "march/workspace"

// The menu: each item lists the diet tags it fits.
const MENU = [
  { name: "Yulaf sütlü latte", tags: ["vegan", "hot"] },
  { name: "Limonlu cheesecake", tags: ["sweet"] },
  { name: "Bademli kurabiye", tags: ["vegan", "gluten-free", "sweet"] },
  { name: "Türk kahvesi", tags: ["vegan", "gluten-free", "hot"] },
  { name: "Çikolatalı brownie", tags: ["gluten-free", "sweet"] },
  { name: "Sıcak çikolata", tags: ["hot", "sweet"] },
]
// How many menu items carry a tag: the chips show it as their count.
const count = (tag: string) => MENU.filter((m) => m.tags.includes(tag)).length

export function CafeMenu() {
  // The selected filter values. bind:value keeps this signal and the chips in step both ways.
  let $diet: string[] = []
  return <div sx={{ flex: "col", gap: 3, p: 4 }}>
    {/* options: value (what lands in $diet), label, count. Without `multiple={false}` several chips can be on. */}
    <FilterChipBar bind:value={$diet} options={[
      { value: "vegan", label: "Vegan", count: count("vegan") },
      { value: "gluten-free", label: "Glutensiz", count: count("gluten-free") },
      { value: "hot", label: "Sıcak", count: count("hot") },
      { value: "sweet", label: "Tatlı", count: count("sweet") },
    ]} />
    {/* The list reads $diet, so it updates on every tap: an item stays when it has every selected tag. */}
    <ul sx={{ flex: "col", gap: 1 }}>
      {() => MENU.filter((m) => $diet.every((d) => m.tags.includes(d))).map((m) => <li>{m.name}</li>)}
    </ul>
  </div>
}
