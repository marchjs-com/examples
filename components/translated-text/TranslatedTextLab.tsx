// TranslatedTextLab: the full-featured TranslatedText example; it uses every prop at least once.
//
// Props shown here: original, text, from, to, translate, showOriginal (bind:showOriginal), onShowOriginalChange,
// source, bar, as, labels, swap, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// TranslatedTextLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { TranslatedText } from "march/text"
import { animate } from "march/motion"

// The original (Spanish) and its translations, by target language.
const ORIGINAL = "¡La paella estaba deliciosa y el camarero fue muy amable!"
const GIVEN: Record<string, string> = {
  tr: "Paella çok lezzetliydi, garson da çok kibardı!",
  en: "The paella was delicious and the waiter was very kind!",
}

// A fake translation hook (no network): it answers from GIVEN after 600 ms, and stops when `signal` aborts (a new
// original, a new target or a retry cancels the old call).
const translate = (original: string, from: string | undefined, to: string, { signal }: { signal: AbortSignal }) =>
  new Promise<string>((resolve, reject) => {
    const timer = setTimeout(() => (GIVEN[to] ? resolve(GIVEN[to]) : reject(new Error("no translation"))), 600)
    signal.addEventListener("abort", () => clearTimeout(timer))
  })

export function TranslatedTextLab() {
  // One signal per control: which version shows (two-way bound), how often the reader switched (the callback), the
  // target language, whether the translation comes from the hook instead of `text`, and whether motion is on.
  let $original = false
  let $switches = 0
  let $to = "tr"
  let $hook = false
  let $motion = true
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $original = !$original}>{() => ($original ? "Çeviriye dön" : "Özgüne geç")}</Button>
      <Button size="sm" on:click={() => $to = $to === "tr" ? "en" : "tr"}>{() => `Hedef: ${$to}`}</Button>
      <Button size="sm" on:click={() => $hook = !$hook}>{() => ($hook ? "Hazır çeviri" : "Kancayı kullan")}</Button>
      <Button size="sm" on:click={() => $motion = !$motion}>{() => ($motion ? "Hareketi kapat" : "Hareketi aç")}</Button>
    </div>
    {/* The visible output of the bound state and of onShowOriginalChange's counter. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `Gösterilen: ${$original ? "özgün" : "çeviri"} · geçiş: ${$switches}`}</p>
    {/* The props, group by group:
        - class: our class (used by the tests).
        - original / from: the original text and its language.
        - text: the translation when you already have it; it wins over `translate`. An accessor here: with the hook
          switched on it returns undefined, so the hook makes the translation.
        - to: the translation's language (default: the app's locale); an accessor, the Lab switches it.
        - translate: the hook; it gets (original, from, to, { signal }) and returns a Promise of the text.
        - bind:showOriginal / onShowOriginalChange: which version shows; the callback runs when the reader switches.
        - source: a note after the line ("Örnek çevirmen"). bar: the line's place, "below" (default), "above" or false.
        - as: the text's element (p, div, span, blockquote).
        - labels: every text of the line, the switch, the loading and failure states; `from` and `original` may be
          functions that get the language's name.
        - swap: your own switch animation (it gets the text element and { toOriginal }); false: none.
        - motion: false (or reduced motion) switches without movement. */}
    <TranslatedText class="lab-trx" original={ORIGINAL} from="es"
      text={() => ($hook ? undefined : GIVEN[$to])} to={() => $to} translate={translate}
      bind:showOriginal={$original} onShowOriginalChange={() => $switches++}
      source="Örnek çevirmen" bar="above" as="div"
      labels={{
        from: (name) => `${name} dilinden çevrildi`, original: (name) => `Özgün metin · ${name}`,
        showOriginal: "Aslını göster", showTranslation: "Çeviriyi göster",
        loading: "Çeviri yapılıyor…", failed: "Çeviri başarısız.", retry: "Bir daha dene",
      }}
      swap={(el, { toOriginal }) => { animate(el, { opacity: [0, 1], transform: [toOriginal ? "translateX(-6px)" : "translateX(6px)", "translateX(0px)"] }, { duration: 260 }) }}
      motion={() => $motion} />
  </div>
}
