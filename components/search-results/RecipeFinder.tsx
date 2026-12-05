// RecipeFinder: a creative, simple SearchResults. Search a small recipe box; misspell a word ("menmen" as "mnemen")
// and "Did you mean" offers the right one.
//
// What it shows and why: SearchResults does not search, it shows. We filter our recipes in onSearch (here a plain
// "every word appears" match) and hand the result back through `results`. `vocabulary` is the list of words we know:
// when a query word is not in it but is close to one (a typo or two), SearchResults offers the fix and searching it
// is one click. The query's words are marked in titles and snippets, ignoring case, accents and the Turkish i.
// Keyboard: ArrowDown in the field moves into the results; the arrow keys walk them.
import { SearchResults, type SearchResult } from "march/workspace"

const RECIPES: SearchResult[] = [
  { id: "1", title: "Menemen", snippet: "Domates, biber ve yumurta; üstüne biraz pul biber." },
  { id: "2", title: "Mercimek çorbası", snippet: "Kırmızı mercimek, soğan, havuç; limonla servis edilir." },
  { id: "3", title: "Fırında makarna", snippet: "Beşamel soslu, kaşarlı, kenarları çıtır makarna." },
  { id: "4", title: "Domatesli pilav", snippet: "Tereyağı, domates salçası ve pirinç; yanına cacık." },
]
// Every word that appears in a title: the "Did you mean" suggestions come from here.
const WORDS = RECIPES.flatMap((r) => r.title.split(" "))

export function RecipeFinder() {
  let $q = "domates"
  let $hits: SearchResult[] = []
  // Our own search: keep a recipe when every query word appears in its title or snippet (case-insensitive).
  const search = (q: string) => {
    const words = q.toLocaleLowerCase("tr").split(/\s+/).filter(Boolean)
    $hits = words.length ? RECIPES.filter((r) => words.every((w) => `${r.title} ${r.snippet}`.toLocaleLowerCase("tr").includes(w))) : []
  }
  // Start with a query already searched, so the page opens with results.
  search($q)
  return <div sx={{ p: 4 }} style={{ maxWidth: "32rem" }}>
    {/* bind:query keeps the field and $q in step; onSearch runs (debounced) while typing, at once on Enter. */}
    <SearchResults bind:query={$q} onSearch={search} results={$hits} vocabulary={WORDS}
      tips={<p>Bir malzeme deneyin: "domates", "mercimek".</p>} />
  </div>
}
