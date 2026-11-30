// A presentation in the browser: a five-slide deck with step-by-step bullets, a split slide, a counting number, a
// speaker view, full screen and print. Built from Presentation (march/landing).
//
// This is the project's entry (march.project.json › "entry"); MarchIDE renders its default export, App. The slides
// themselves are in src/data/slides.tsx; this file wires the deck to the address and to the speaker view.
//
// Where the state lives:
// - The slide number is in the query string (?slide=3), read with query() and written with setQuery() from
//   march/router. Reloading or sharing the link opens the same slide, and the browser's address stays the single
//   source of truth. In MarchIDE's preview the code gets its own in-memory router, so this works there too (the
//   number just is not visible in an address bar).
// - The speaker view (current slide, next slide, notes, timer) is the ?presenter=1 query value. The marchjs.com page
//   opened it in a second window; a preview frame cannot open a second copy of the project, so here a button under
//   the deck switches the same deck between the audience view and the speaker view.
import "./styles.css";
import { untrack } from "march";
import { query, setQuery } from "march/router";
import { Button } from "march/ui";
import { Presentation } from "march/landing";
import { monitor } from "march/icons";
import { DemoSlides } from "./data/slides.tsx";

export default function App() {
  // query() is reactive: these two read it, so anything built from them follows the address.
  // Slide numbers are 1-based in the URL (readable for people) and 0-based for the deck.
  const slide = () => String(query()["slide"] ?? "1")
  const presenter = () => query()["presenter"] === "1"
  // setQuery merges into the query string and replaces the history entry (no back-button entry per slide);
  // null removes a key.
  const togglePresenter = () => void setQuery({ presenter: presenter() ? null : "1" })
  return <div class="sc-sample-slides">
    <h1 class="sc-slides-title">March tanıtım sunumu</h1>
    {/* The deck is rebuilt when the presenter flag changes (the speaker view is chosen when the deck is built); the
        current slide survives because it comes from the query string.
        - index / setIndex make the deck controlled: it shows index() and calls setIndex when the visitor moves.
        - transition="slide": slides move sideways on the motion engine (mirrored in RTL); "fade", "zoom", "none" or
          your own (incoming, outgoing, direction) => void are the other choices. Reduced motion swaps instantly.
        - sync: windows or tabs showing a deck with the same sync name stay on the same slide (a cross-tab channel), so
          a speaker view opened in another tab follows along. sync={false} turns it off.
        - label is the accessible name of the deck region. Keyboard: ← → / Page Up / Page Down / Space move, Home / End
          jump, F toggles full screen; printing lays every slide on its own page. */}
    {() => {
      // Read the flag here, in the block itself, so this block re-runs when the flag changes, and build the deck
      // inside untrack(): nothing the deck reads while it is built (such as the current slide) may rebuild it, or every
      // slide change would start a new deck instead of playing the transition.
      const speaker = presenter()
      return untrack(() => <Presentation label="March tanıtım sunumu" transition="slide" sync="landing-slides"
        index={() => Math.max(0, Number(slide()) - 1 || 0)} setIndex={(i) => void setQuery({ slide: String(i + 1) })}
        presenter={speaker}>
        <DemoSlides />
      </Presentation>)
    }}
    {/* The speaker view switch. `pressed` makes Button a toggle: it sets aria-pressed (assistive tech hears "on" /
        "off") and the shared pressed look. */}
    <Button variant="secondary" size="sm" icon={monitor} pressed={presenter} onClick={togglePresenter}>
      {() => (presenter() ? "İzleyici görünümüne dön" : "Konuşmacı görünümü")}
    </Button>
    <p class="sc-slides-help m-muted">← → ya da boşluk: ilerle · F: tam ekran · Konuşmacı görünümü: üstteki düğme · Yazdır: her slayt bir sayfa</p>
  </div>
}
