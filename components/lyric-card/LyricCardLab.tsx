import { Button, Segmented } from "march/ui"
import { LyricCard } from "march/player"
import type { LyricCardHandle } from "march/ui"

// LyricCardLab: every LyricCard prop in one place, so you can see what each one changes and copy the line you need.
// LyricCard is a shareable picture card for a few lines of lyrics, a quote or a proverb: it lays the text out on a
// styled background and can export it as an image (download or share). Use it when a listener should be able to
// post "this line" somewhere else.
//
// Props shown below: lines, track + from + to, title, artist, cover, palette, layout, align, grain, gradient, quote,
// brand, font, width, download, share, fileName, image, motion, labels, onReady, onExport, class.

// A caption track: timed cues. A card can cut a time range out of it (from / to) instead of taking plain lines.
const TRACK = { cues: [
  { start: 0, end: 4, text: "Twinkle, twinkle, little star," },
  { start: 4, end: 8, text: "How I wonder what you are!" },
  { start: 8, end: 12, text: "Up above the world so high," },
  { start: 12, end: 16, text: "Like a diamond in the sky." },
] }

export function LyricCardLab() {
  // Reactive state: the layout chosen in the Segmented control, and two log strings for the export results.
  let $layout = "square"
  let $size = ""
  let $exported = ""
  // The handle that onReady gives us, used to render the card to an image from our own button.
  let card: LyricCardHandle | null = null
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The layout switch: bind:value keeps $layout in step with the selected segment. The labels are Turkish for
        square, story (tall phone format) and wide. */}
    <Segmented bind:value={$layout} aria-label="Düzen" options={[{ value: "square", label: "Kare" }, { value: "story", label: "Hikâye" }, { value: "wide", label: "Geniş" }]} />
    <div sx={{ flex: ["row", "wrap"], gap: 3 }}>
      {/* 1. A fully dressed card built from a track.
          - track + from + to: take only the cues between seconds 3 and 9. layout is a function, so the card follows
            the Segmented control above.
          - align: where the text sits. title, artist and cover: the credit line and the picture behind the text.
          - palette: override single colors (here only the accent); the rest is derived from the cover.
          - grain adds film grain, gradient adds the soft color wash, quote replaces the big quote mark with "♪".
          - brand: a small signature in the corner. font and width: the typeface and the card width.
          - download shows the download button; share={false} hides the share button; fileName names the file
            ("yildiz" = "star"); image sets the export format (type, scale and quality).
          - motion={false}: no entrance animation. labels: the card's accessible name and button texts (Turkish,
            "JPEG indir" = "download JPEG", "Gönder" = "send", "Şarkı kartı" = "song card").
          - onReady hands over the handle; onExport reports the finished Blob and how it left (download or share). */}
      <LyricCard class="lab-track" track={TRACK} from={3} to={9} layout={() => $layout as "square"} align="center" title="Twinkle Twinkle" artist="Halk şarkısı"
        cover="/media/cover-3.jpg" palette={{ accent: "#ffd166" }} grain gradient quote="♪" brand="marchjs.com" font="Georgia, serif" width="16rem"
        download share={false} fileName="yildiz" image={{ type: "image/jpeg", scale: 0.5, quality: 0.9 }} motion={false}
        labels={{ download: "JPEG indir", share: "Gönder", card: "Şarkı kartı" }}
        onReady={(c: LyricCardHandle) => { card = c }} onExport={(b: Blob, how: string) => { $exported = `${how} ${b.type}` }} />
      {/* 2. The plainest card: lines is a plain array, a full custom palette (dark: false for a light card), and
          grain, gradient, quote, download and share all switched off. motion as a function replaces the entrance
          animation: it is called once per line with the element and its index (here it only records the index). */}
      <LyricCard class="lab-plain" lines={["Sade bir kart", "grensiz ve geçişsiz"]} grain={false} gradient={false} quote={false}
        palette={{ bg: "#ffffff", fg: "#111111", muted: "#555555", accent: "#3a86ff", dark: false }} download={false} share={false}
        motion={(el: HTMLElement, i: number) => { el.dataset.order = String(i) }} width="12rem" />
    </div>
    <div sx={{ flex: ["row", "center"], gap: 2 }}>
      {/* Exporting from your own button: card.toImage() renders the card to a Blob (scale 0.25 keeps it small and
          fast). "Görüntüyü üret" means "make the image". */}
      <Button size="sm" class="lab-measure" on:click={async () => { const b = await card!.toImage({ scale: 0.25 }); $size = `${b.type} ${b.size > 0}` }}>Görüntüyü üret</Button>
      <small class="lab-out">{() => `${$size} ${$exported}`}</small>
    </div>
  </div>
}
