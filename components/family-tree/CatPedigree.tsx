// CatPedigree: a creative, simple FamilyTree. Three generations of a cattery's show cats, each line in its own colour.
//
// What it shows and why: a family tree is `data` — the oldest generation, each with `partners` and `children`.
// - A person (here: a cat) and their partners sit side by side, joined by a line; their kittens hang below the couple.
// - `born` / `died` become the years on the card and are said in words to screen readers ("born 2016").
// - `color` is a theme token: the card's start edge takes it, so each line is easy to follow.
// - Click a cat: its whole line lights up — parents and grandparents above, kittens below.
// - The count badge under a couple folds their kittens; the cards glide to fill the gap (reduced motion: they jump).
import { FamilyTree, type FamilyPerson } from "march/workspace"

const CATS: FamilyPerson = { id: "pamuk", name: "Pamuk", born: 2014, color: "brand-orange", partners: [{ id: "duman", name: "Duman", born: 2013 }], children: [
  { id: "tarcin", name: "Tarçın", born: 2017, color: "cat-2", partners: [{ id: "zeytin", name: "Zeytin", born: 2016 }], children: [
    { id: "kurabiye", name: "Kurabiye", born: 2021 },
    { id: "lokum", name: "Lokum", born: 2021 },
  ] },
  { id: "bulut", name: "Bulut", born: 2017, color: "cat-6" },
] }

export function CatPedigree() {
  return <div sx={{ p: 3 }}>
    <FamilyTree data={CATS} cardSize={[150, 56]} labels={{ tree: "Kedi soyu" }} />
  </div>
}
