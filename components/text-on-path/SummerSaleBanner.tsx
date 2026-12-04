// SummerSaleBanner: a real-life TextOnPath. The top of a shop's campaign page: an arched title over the offer and a
// wavy announcement ribbon that flows along like a ticker.
//
// What it shows and why: an arch over a heading draws the eye without an image, and a slow flowing ribbon carries a
// short announcement. Both are real SVG text (sharp at any size, selectable) and each one is a single image with an
// accessible name for screen readers. The offer itself (price, button) stays ordinary content, because people must be
// able to read and use it whatever the decoration does.
import { Button, Card } from "march/ui"
import { TextOnPath } from "march/text"

export function SummerSaleBanner() {
  return <Card>
    <div sx={{ flex: "col", gap: 2, p: 3 }}>
      {/* The arch: shape="arc" (the default) with `bend` 0.7 for a strong curve. animation="enter" (the default) slides
          the words into place once; `duration` is that slide in ms. `width` / `height` set the drawing box in SVG
          units; the drawing then scales to the card's width. */}
      <TextOnPath text="Yaz indirimi başladı" shape="arc" bend={0.7} fontSize={40} width={500} height={170}
        animation="enter" duration={1400} />
      <p sx={{ text: ["xl", "center"] }}><strong>Tüm sandaletlerde %40</strong></p>
      <p sx={{ text: ["sm", "center"], color: "muted" }}>Kampanya 31 Temmuz'a kadar, stoklarla sınırlı.</p>
      <div sx={{ flex: ["row", "center"], gap: 2 }}>
        <Button variant="primary">Alışverişe başla</Button>
      </div>
      {/* The ribbon: shape="wave" with a gentle `bend`, animation="flow" moves the text along the wave forever; a long
          `duration` (18 s per pass) keeps it calm. `label` gives a clean accessible name, `showPath` draws the wave
          itself as a faint dashed guide so the ribbon has a visible track. With reduced motion it stays still. */}
      <TextOnPath text="Ücretsiz kargo · 2 al 1 öde · Aynı gün teslimat" shape="wave" bend={0.35} fontSize={22}
        height={120} animation="flow" duration={18000} showPath label="Ücretsiz kargo, 2 al 1 öde, aynı gün teslimat" />
    </div>
  </Card>
}
