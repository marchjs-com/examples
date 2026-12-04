import { ErrorPage } from "march/app"

// A 404 for a hiking app: the creative, minimal use of ErrorPage.
// One prop is enough for a whole state: kind="404" brings its own drawing (a pin floating over a path that runs
// out), the code, a title, a line of text and the next steps (Go home, Go back), all translated.
// We change only the words, so the page speaks the app's language, and add a search box with onSearch.
//
// Sizes: size="page" (default) fills the screen's height for a route's fallback; size="section" (used here) is
// compact, for a card or a panel. headingLevel={2} keeps the outline right when the page already has an <h1>.

export function LostHiker() {
  let $found = ""
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* onSearch shows a SearchBox under the text; it is called with the query on Enter. */}
    <ErrorPage kind="404" size="section" headingLevel={2}
      title="Bu patika haritada yok"
      text="Belki işaretler silinmiştir. Bir rota arayın ya da başlangıca dönün."
      onSearch={(q: string) => { $found = `"${q}" için 4 rota bulundu` }} />
    <p sx={{ m: 0, color: "muted" }}>{() => $found}</p>
  </div>
}
