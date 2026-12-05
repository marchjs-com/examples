// PricingHighlights: a real-life HandMark. A pricing card on a landing page whose key words get marked by hand.
//
// What it shows and why: a few hand marks guide the eye to what matters (the plan people pick, the price, the
// guarantee) without loud colours or icons. They draw in sequence when the card scrolls into view, the marker
// highlight sits behind the price like a real highlighter, and the "Pro" circle appears only while the reader points
// at (or focuses) the plan's name, with trigger="hover". The text itself never changes: it stays selectable and is
// read normally; `label` adds the meaning a mark carries for screen readers.
import { Button, Card } from "march/ui"
import { HandMark } from "march/text"

export function PricingHighlights() {
  return <Card title="Pro plan" subtitle="Büyüyen ekipler için">
    <div sx={{ flex: "col", gap: 3, p: 3 }}>
      {/* trigger="hover": drawn while the pointer is on the word (or the keyboard focus is inside), erased on leave.
          kind="circle" with passes={3} goes around three times, like a quick doodle. The plan's name is a
          Button, so it can take keyboard focus, and the mark follows the focus too. */}
      <p>
        {"Ekiplerin çoğu "}
        <HandMark kind="circle" trigger="hover" passes={3} padding={6}><Button size="sm" variant="ghost">Pro</Button></HandMark>
        {" planı seçiyor."}
      </p>
      {/* kind="marker": a highlighter stroke as tall as the line, drawn behind the text (warning colour by default).
          label="indirimli fiyat": a screen reader hears the meaning, not a drawing. */}
      <p sx={{ text: "xl" }}>
        <HandMark kind="marker" label="indirimli fiyat" duration={1000}>Aylık 149 ₺</HandMark>
        <span sx={{ text: "sm", color: "muted" }}> (yıllık ödemede)</span>
      </p>
      {/* A sequence: `delay` waits until the price is marked; kind="underline" with a calm `roughness` of 0.2 looks
          almost ruled, and `color` takes a theme token. */}
      <p>
        <HandMark kind="underline" color="success" roughness={0.2} delay={900}>30 gün koşulsuz iade</HandMark>
        {", "}
        <HandMark kind="bracket" color="brand-blue" delay={1500}>sınırsız proje</HandMark>
        {" ve öncelikli destek."}
      </p>
      {/* kind="box" around a short note; kind="cross" would cross it out, kind="strike" strike it through. */}
      <p sx={{ text: "sm" }}>
        <HandMark kind="box" color="brand-purple" delay={2100}>Kredi kartı gerekmez</HandMark>
      </p>
      <Button variant="primary">Pro'yu dene</Button>
    </div>
  </Card>
}
