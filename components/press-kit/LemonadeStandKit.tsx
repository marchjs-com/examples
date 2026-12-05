// LemonadeStandKit: the smallest fun PressKit — a press page for a lemonade stand on the corner of the street. Even a
// tiny venture can hand the neighbourhood newsletter its colours, a sentence about itself and a few facts.
//
// What it shows:
// - Only `name` is required; every other section (logos, colours, about, facts…) appears only when you pass it, so
//   a small kit stays small.
// - `colors`: each brand colour as a swatch; `color` takes a theme token ("brand-gold") or any CSS colour, and the
//   `codes` become copy buttons (named "Copy #F5C400" for screen readers, "Copied" after a press).
// - `about` as one plain string: no short / long switch is drawn.
// - `facts`: label / value pairs drawn as a KeyValue list.
// - Sections rise in as they scroll into view; reduced motion (or motion={false}) shows them at once.
// When to use it: a school club, a bake sale, a hobby project: any "about us for the press" that fits on one card.
import { PressKit } from "march/company"

// The stand's two colours. "brand-gold" is a theme token, so it follows the light / dark theme; the codes are what
// a designer would copy into their own tool.
const COLORS = [
  { name: "Limon sarısı", color: "brand-gold", codes: ["#F5C400"] },
  { name: "Nane yeşili", color: "#3FB68B", codes: ["#3FB68B", "rgb(63 182 139)"] },
]

// Facts: any value is fine (numbers are written as they are).
const FACTS = [
  { label: "Açılış", value: "Temmuz 2026" },
  { label: "Günlük bardak", value: 42 },
  { label: "Şube", value: "Moda, köşe başı" },
]

export function LemonadeStandKit() {
  // labels.title turns the heading into our own sentence (the name is handed to it); the other labels rename the
  // section headings and the copy button. Any label you leave out keeps the translated default.
  return <div style={{ maxWidth: "40rem" }}>
    <PressKit name="Limonata Köşesi" colors={COLORS} facts={FACTS}
      about="Limonata Köşesi, iki kardeşin yaz tatilinde kurduğu, şekeri az, naneli limonata satan sokak tezgâhıdır."
      labels={{ title: (name: string) => `${name} · basın köşesi`, colors: "Renklerimiz", about: "Biz kimiz?", facts: "Rakamlarla", copy: "Metni kopyala" }} />
  </div>
}
