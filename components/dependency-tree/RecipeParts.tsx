// RecipeParts: a creative, simple DependencyTree. A dish "depends on" its sub-recipes and ingredients, like a package
// depends on other packages.
//
// What it shows and why: DependencyTree is not only for code. Anything built from parts reads well as an indented
// tree with guide lines. Here:
// - `version` carries the amount ("250 g"), `note` a hint, and `status` marks what you still need to buy: "missing"
//   (in words, next to a red dot, so colour is never the only cue).
// - The same ingredient used twice (butter) is shown once in full; the second time it is marked "deduped" and its
//   link jumps to the first one — that is how a shopping list stays short.
// - depth={2} opens two levels at first; Right / Left on the keyboard open and close the rest.
// - summary={false}: for a recipe the counts line would be noise.
import { DependencyTree, type Dependency } from "march/workspace"

const butter: Dependency = { name: "Tereyağı", version: "200 g" }

const PIE: Dependency = { name: "Elmalı turta", version: "8 dilim", dependencies: [
  { name: "Hamur", dependencies: [{ name: "Un", version: "300 g" }, butter, { name: "Şeker", version: "2 yk" }] },
  { name: "İç harç", dependencies: [{ name: "Elma", version: "5 adet", status: "missing", note: "pazardan" }, { name: "Tarçın", version: "1 tk" }, butter] },
  { name: "Üstü için", dependencies: [{ name: "Pudra şekeri", version: "1 yk", status: "missing" }] },
] }

export function RecipeParts() {
  return <div sx={{ p: 3 }}>
    <DependencyTree data={PIE} depth={2} summary={false} labels={{ tree: "Tarifin parçaları", filter: "Malzeme ara" }} />
  </div>
}
