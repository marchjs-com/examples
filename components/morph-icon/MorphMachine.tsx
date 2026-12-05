// MorphMachine: the smallest fun MorphIcon — one big icon that flows into the next shape each time you press "Sonraki".
// Twelve built-in shapes, and none of them is swapped: every bar slides to its new place.
//
// What it shows:
// - MorphIcon draws the shape named by `name`; when `name` changes, the path morphs point by point on the motion
//   engine (a short spring). Pressing quickly interrupts a morph mid-way and it turns smoothly to the new shape.
// - MORPH_ICONS lists the built-in shapes; Object.keys gives their names, so the machine walks through all of them.
// - `size` makes it big (px or any CSS length); `label` names it, because here it stands alone (role="img").
// - Under reduced motion the shape changes at once, with no code of ours.
// When to use it: a playful state change where the icon itself tells the story (a mascot, an onboarding step).
import { MorphIcon, MORPH_ICONS } from "march/animation"
import { Button } from "march/ui"

// Every built-in shape name, in the library's order ("play", "pause", "menu", "close"…).
const NAMES = Object.keys(MORPH_ICONS)

// Turkish names for the label, so a screen reader says what the icon shows now.
const SPOKEN: Record<string, string> = {
  play: "oynat", pause: "duraklat", menu: "menü", close: "kapat", plus: "artı", check: "onay", minus: "eksi",
  arrowLeft: "sol ok", arrowRight: "sağ ok", chevronDown: "aşağı", chevronUp: "yukarı", stop: "dur",
}

export function MorphMachine() {
  // The machine's only state: which shape is showing.
  let $at = 0
  const name = () => NAMES[$at % NAMES.length]!
  return <div sx={{ flex: "col", gap: 3 }} style={{ alignItems: "center" }}>
    {/* The stage: a soft circle with the icon in the accent colour (MorphIcon fills with currentColor).
        name and label get functions: MaybeFn props stay live when they are given a function. */}
    <div sx={{ p: 6 }} style={{ background: "var(--m-surface-2)", color: "var(--m-accent, var(--m-primary))", borderRadius: "50%" }}>
      <MorphIcon name={name} size={96} label={() => `Şekil: ${SPOKEN[name()] ?? name()}`} />
    </div>
    <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
      <Button variant="ghost" on:click={() => { $at = ($at + NAMES.length - 1) % NAMES.length }}>Önceki</Button>
      <span sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => `${($at % NAMES.length) + 1} / ${NAMES.length}`}</span>
      <Button on:click={() => { $at = $at + 1 }}>Sonraki</Button>
    </div>
  </div>
}
