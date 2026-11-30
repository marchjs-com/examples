// The deck: five slides (title, step-by-step bullets, a split slide with the product, a counting number, thanks).
//
// DemoSlides returns an array of <Slide>s; main.tsx puts them inside <Presentation>. Edit or add slides here.
// Per slide:
// - layout: "title" (big centred title), "content" (default), "split" (two columns: the first two children),
//   "center" or "image".
// - tone: "brand" (brand gradient), "inverse" (dark) or "plain".
// - notes: the speaker notes, shown only in the speaker view.
// - background: any node painted behind the slide; here an animated mesh Overlay at 35 % opacity.
// <Appear> shows its children one per step: → / Space first reveals the next bullet, then moves to the next slide.
// Printing shows every step. Slide type scales with the 16:9 stage (container units, see .sc-deck-* in styles.css),
// so the deck looks the same on a laptop and on a projector.
import { Slide, Appear, Counter } from "march/landing";
import { Overlay } from "march/ui";
import { MockApp } from "./demo-kit.tsx";

export function DemoSlides() {
  return [
    <Slide layout="title" tone="brand" notes="Herkese merhaba. Bu sunum tamamen tarayıcıda, March ile.">
      <p class="sc-deck-kicker">March</p>
      <h2 class="sc-deck-title">Web sitelerini yeniden düşünmek</h2>
      <p>Ok tuşları, kaydırma ya da dokunma ile ilerle</p>
    </Slide>,
    <Slide notes="Maddeler tek tek gelir: boşluk ya da sağ ok.">
      <h2>Neden yeni bir yol?</h2>
      {/* Appear renders a list (ul) by default, so its children are li elements. */}
      <Appear><li>İlk boyama 15 KB'ın altında</li><li>Tek hareket motoru, görünmeyen durur</li><li>Her dilde, her yönde</li></Appear>
    </Slide>,
    <Slide layout="split" notes="Sol tarafta anlatım, sağda ürün.">
      <div><h2>Bloklarla kur</h2><p>Hero, fiyatlar, yorumlar, SSS: hepsi aynı dili konuşur.</p></div>
      <MockApp class="sc-deck-mock" />
    </Slide>,
    <Slide layout="center" tone="inverse" background={<Overlay effect="mesh" opacity={0.35} />} notes="Rakamlar görünce sayar.">
      {/* start="now": the counter starts as soon as it is built (the slide being shown), instead of waiting until
          it scrolls into view as it would on a page. Reduced motion shows the final value. */}
      <h2><Counter value={98.6} decimals={1} suffix="%" start="now" /></h2>
      <p>daha az JavaScript</p>
    </Slide>,
    <Slide layout="title" notes="Teşekkürler, sorular?">
      <h2 class="sc-deck-title">Teşekkürler</h2>
      <p>Sorular?</p>
    </Slide>,
  ]
}
