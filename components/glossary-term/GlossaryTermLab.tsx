// GlossaryTermLab: the full-featured GlossaryTerm example; it uses every prop at least once, and addGlossary.
//
// Props shown here: term, definition, title, href, placement, delay, motion, variant, class and content (children).
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// GlossaryTermLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { GlossaryTerm, addGlossary } from "march/text"

// addGlossary adds entries to the app's glossary without replacing the others (setGlossary would replace them all).
// The glossary is reactive: an entry added later updates every term that uses it.
addGlossary({
  sinyal: { title: "Sinyal", definition: "Değişince yalnız onu okuyan yerleri güncelleyen değer.", aliases: ["signal"] },
  sözlük: { definition: "Uygulamadaki tüm terimlerin anlamlarını toplayan sayfa.", href: "#sozluk" },
})

const VARIANTS = ["dotted", "underline", "highlight", "plain"] as const

export function GlossaryTermLab() {
  // One signal per control: the word's look, whether the term uses its own definition instead of the glossary's, and
  // whether the tip shows a heading.
  let $variant = 0
  let $own = false
  let $title = true
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $variant = ($variant + 1) % VARIANTS.length}>{() => `Görünüm: ${VARIANTS[$variant]}`}</Button>
      <Button size="sm" on:click={() => $own = !$own}>{() => ($own ? "Sözlük tanımı" : "Kendi tanımı")}</Button>
      <Button size="sm" on:click={() => $title = !$title}>{() => ($title ? "Başlığı gizle" : "Başlığı göster")}</Button>
    </div>
    {/* The visible state of the controls. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `Görünüm: ${VARIANTS[$variant]} · tanım: ${$own ? "kendi" : "sözlük"}`}</p>
    <p sx={{ p: 3 }}>
      {"Bir "}
      {/* The main term, prop group by prop group:
          - class: our class (used by the tests); children: the word as written in the sentence.
          - term: the glossary key to look up ("sinyal"); it differs from the written word ("sinyaller").
          - definition: wins over the glossary; an accessor that returns undefined falls back to the glossary.
          - title: the tip's heading; false hides it, a string replaces the glossary's name.
          - variant: the word's look; an accessor, so the button switches it.
          - placement / delay: the tip's side, and the hover delay in ms (keyboard focus shows it at once).
          - motion: the tip's entrance, "scale" (default), "fade" or "none". */}
      <GlossaryTerm class="lab-gloss" term="sinyal"
        definition={() => ($own ? "Bu cümleye özel, elle yazılmış bir tanım." : undefined)}
        title={() => ($title ? "Sinyal (signal)" : false)} variant={() => VARIANTS[$variant]}
        placement="bottom" delay={150} motion="fade">sinyaller</GlossaryTerm>
      {" değişince yalnız onları okuyan metin yenilenir. Tüm terimler "}
      {/* href: the word becomes a real link to the glossary page; the entry above also has its own href. */}
      <GlossaryTerm term="sözlük" href="#sozluk-sayfasi">sözlük</GlossaryTerm>
      {" sayfasında."}
    </p>
  </div>
}
