// StartupCrew: a creative, simple OrgChart. A five-person startup drawn left to right, each partner in their own colour.
//
// What it shows and why: the smallest useful chart is just `data` — one person with `reports`. Everything else has a
// sensible default: cards with initials (no photos needed), a count badge that folds a branch, a search field, a zoom
// bar, and cards that glide when a branch opens or closes.
// - direction="right" grows the tree toward the inline end, which suits wide, shallow teams (it mirrors in RTL).
// - `color` on a person is a theme token ("cat-2", "brand-orange"…): the card's top edge takes that accent, so each
//   partner's people read as one group. Use tokens, never CSS colours: they follow the theme in light and dark.
// - toolbar={false} hides search and expand / collapse all; with five people they would be noise.
// Keyboard: Tab reaches the chart once; Up / Down walk the people, Right opens or goes to a report, Left closes or goes
// back to the manager, Enter selects. Try folding a branch with its count badge: the others glide into place.
import { OrgChart, type OrgPerson } from "march/workspace"

// The team: the CEO at the top, two partners, each with one hire.
const CREW: OrgPerson = { id: "nil", name: "Nil Ateş", title: "Ortak · CEO", reports: [
  { id: "oguz", name: "Oğuz Yel", title: "Ortak · Ürün", color: "cat-3", reports: [{ id: "pelin", name: "Pelin Su", title: "Tasarımcı" }] },
  { id: "rana", name: "Rana Gök", title: "Ortak · Teknoloji", color: "cat-5", reports: [{ id: "sarp", name: "Sarp Dağ", title: "Geliştirici" }] },
] }

export function StartupCrew() {
  // The chart brings its own height (30rem; a class of yours can change it) and fits the drawing into it at first.
  return <div sx={{ p: 3 }}>
    <OrgChart data={CREW} direction="right" toolbar={false} />
  </div>
}
