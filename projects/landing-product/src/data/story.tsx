// The four steps of "Nasıl çalışır" (ScrollStory): from the screen to the table.
//
// Each StoryStep has a title, a body, a media node shown on the pinned stage while the step is in view, and a color
// token that tints the stage (brand-orange, brand-blue, brand-green, brand-purple are the four brand colours of the
// theme). Media are plain nodes, so a step can show anything: the drawn product screen, a Counter that counts up when
// its step arrives (it honours reduced motion), or three decorative circles (.sc-story-orbs in styles.css).
// This file is .tsx because the media are JSX. Add or remove steps freely; the section grows with them.
import type { StoryStep } from "march/landing";
import { Counter } from "march/landing";
import { MockApp } from "./demo-kit.tsx";

export const STORY: StoryStep[] = [
  { title: "Keşfet", body: "Yakınındaki etkinlikler, ilgi alanına göre: bugün, bu hafta sonu, gelecek ay.", media: <MockApp class="sc-story-mock" />, color: "brand-orange" },
  { title: "Katıl", body: "Tek dokunuşla yerini ayır; gerekiyorsa biletini al. Kimlerin geleceğini önceden gör.", media: <div class="sc-story-num"><Counter value={12} suffix=" kişi" /></div>, color: "brand-blue" },
  { title: "Tanış", body: "Etkinlik sohbetinde merhaba de, istersen görüntülü tanış. Buluşmada kimse yabancı kalmaz.", media: <div class="sc-story-orbs"><i /><i /><i /></div>, color: "brand-green" },
  { title: "Paylaş", body: "Anıları akışta ve hikâyelerde paylaş; yeni arkadaşlarını listene ekle.", media: <div class="sc-story-num"><Counter value={48} suffix=" anı" /></div>, color: "brand-purple" },
]
