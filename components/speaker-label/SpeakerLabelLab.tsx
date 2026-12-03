import { SpeakerLabel, speakerSlot, speakerColor } from "march/player"
import { Button } from "march/ui"

// SpeakerLabelLab: every SpeakerLabel prop in one place, so you can see what each one changes and copy the line you
// need. SpeakerLabel tells who is speaking in a transcript or a caption: a chip, a bracketed tag in capitals, or just
// a colored name. The same name always gets the same color. Use it wherever several voices share one text.
//
// Props shown below: name (also the accessible name), variant (chip, label, text), color, lang, class; and the
// helpers speakerSlot and speakerColor.
export function SpeakerLabelLab() {
  // Reactive state: the name and the variant shown by the first label. The buttons below cycle through them.
  let $name = "inci"
  let $variant: "chip" | "label" | "text" = "chip"
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* Switches the name between "inci" and "Mert" (different names land in different color slots). */}
      <Button class="lab-name" size="sm" on:click={() => { $name = $name === "inci" ? "Mert" : "inci" }}>Ad: {$name}</Button>
      {/* Cycles the variant chip -> label -> text -> chip. ("Biçim" = "form".) */}
      <Button class="lab-variant" size="sm" variant="ghost" on:click={() => { $variant = $variant === "chip" ? "label" : $variant === "label" ? "text" : "chip" }}>Biçim: {$variant}</Button>
    </div>
    <div sx={{ flex: ["row", "wrap", "center"], gap: 3 }} style={{ fontSize: "1.3rem" }}>
      {/* 1. The live label. name is both the text and the accessible name; variant picks the look. lang="tr" makes
          the capitals of the label variant follow Turkish rules (inci becomes INCI with a dotted capital I). */}
      <SpeakerLabel class="lab-main" name={$name} variant={$variant} lang="tr" />
      {/* 2. The same name with lang="en": plain I, so the difference from Turkish capitals is visible. */}
      <SpeakerLabel class="lab-en" name="inci" variant="label" lang="en" />
      {/* 3. color overrides the color derived from the name with a theme color token. */}
      <SpeakerLabel class="lab-color" name="Ece" variant="text" color="brand-pink" />
    </div>
    {/* The helpers on their own: speakerSlot(name) is the color slot number a name maps to, speakerColor(name) the
        color token of that slot, and a second argument forces a token (here brand-blue). */}
    <p class="lab-slot">Mert → yuva {speakerSlot("Mert")} · {speakerColor("Mert")} · {speakerColor("Mert", "brand-blue")}</p>
  </div>
}
