import { MediaBins } from "march/components/video/media-bins"
import { Picture } from "march/ui"
import type { BinState } from "march/video/pro/bins"
import { appUrl } from "march/base"

// MoodBoard: a colour mood board for the next film, sorted into warm and cool folders.
// The pictures are the site's abstract covers. Each item has a colour label (the swatch on its card), a few have a
// rating; the "Sıcak" and "Soğuk" folders sit under the board. Double-click a card (or press Enter) and it opens big on
// the right. Drag a card onto another folder in the tree to move it; F2 renames, right-click labels.
// Use this pattern for any visual collection that needs folders, labels and a quick look: references, swatches, frames.
export function MoodBoard() {
  // The media: what each item is (src, kind, a name; meta.thumb is the card's picture).
  const media = ["cover-1", "cover-2", "cover-3", "cover-4", "dusk"].map((n, i) => ({
    id: n, src: appUrl(`media/${n}.jpg`), kind: "image", name: ["Gün batımı", "Mavi dalga", "Yeşil geometri", "Mor halkalar", "Alacakaranlık"][i]!,
    meta: { thumb: appUrl(`media/${n}.jpg`) },
  }))
  // The bins state (march/video/pro/bins): folders with their item ids, the items with labels / ratings, no smart
  // collections. $bins is reactive: MediaBins writes every change (move, rename, label) back through bind:value.
  let $bins: BinState = {
    bins: [
      { id: "root", name: "Pano", items: [] },
      { id: "warm", name: "Sıcak", parent: "root", color: "cat-1", items: ["cover-1", "dusk", "cover-4"] },
      { id: "cool", name: "Soğuk", parent: "root", color: "cat-5", items: ["cover-2", "cover-3"] },
    ],
    items: media.map((m, i) => ({ id: m.id, kind: "media" as const, ref: m.id, name: m.name, label: i % 2 ? "cat-5" : "cat-1", rating: i === 0 ? 5 : undefined })),
    smart: [],
  }
  let $open = "warm"
  let $picked = appUrl("media/cover-1.jpg")
  // smart={false}: no smart collections heading; info={false}: no metadata strip (a mood board needs none).
  return <div sx={{ flex: ["row", "wrap"], gap: 3, p: 3 }}>
    <div sx={{ flex: "grow" }} style={{ minWidth: "20rem" }}>
      <MediaBins bind:value={$bins} bind:bin={$open} media={media} smart={false} info={false}
        onOpen={(_item, m) => { if (m) $picked = m.src }} />
    </div>
    <Picture src={() => $picked} alt="Seçilen kapak" width={256} height={256} fit="cover" />
  </div>
}
