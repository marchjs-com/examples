// AlienDictionary: a creative, simple GlossaryTerm. A message from a friendly alien full of strange words; hover or
// focus a word to read what it means.
//
// What it shows and why: a glossary tip explains a word without sending the reader away. Here each word carries its
// own `definition`, which is the quickest way for a few words on one page. `variant="highlight"` paints the words
// like a marker so they are easy to spot; `title` sets the heading of the small card.
// Keyboard: each word is focusable (Tab) and shows its card at once; Escape hides it.
import { GlossaryTerm } from "march/text"

export function AlienDictionary() {
  return <div sx={{ flex: "col", gap: 3, p: 4 }}>
    <p sx={{ text: "sm", color: "muted" }}>Gezegen Zorb'dan gelen mesaj 👽</p>
    {/* - definition: the meaning shown in the tip (plain text; a tooltip holds no links).
        - title: the tip's heading; without it the word itself is used.
        - variant="highlight": the word's look (others: "dotted", the default, "underline", "plain").
        - placement="bottom": the tip opens below the word; delay={100}: a quicker hover tip (focus is always instant). */}
    <p sx={{ text: "lg" }}>
      {"Selam dünyalı! Bu sabah "}
      <GlossaryTerm definition="Üç güneşin aynı anda doğduğu an. Zorb'da kahvaltı saati." title="Blorp (isim)" variant="highlight" placement="bottom" delay={100}>blorp</GlossaryTerm>
      {" vaktinde uyandım, bir kase "}
      <GlossaryTerm definition="Mor, zıplayan ve tadı çileğe benzeyen bir meyve." title="Gliptik (isim)" variant="highlight" placement="bottom" delay={100}>gliptik</GlossaryTerm>
      {" yedim ve uzay gemimle "}
      <GlossaryTerm definition="Işıktan hızlı ama park etmekten yavaş gitmek." title="Zoomlamak (fiil)" variant="highlight" placement="bottom" delay={100}>zoomladım</GlossaryTerm>
      {". Görüşmek üzere!"}
    </p>
  </div>
}
