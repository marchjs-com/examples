import { MediaBins, CLIP_MIME } from "march/components/video/media-bins"
import type { BinState } from "march/video/pro/bins"
import { appUrl } from "march/base"

// MediaBinsLab: every MediaBins prop in one place, so you can see what each one changes and copy the line you need.
// MediaBins is the project panel of a pro editor: a bins tree (with smart collections), the open bin's path, a toolbar
// (search, grid / list, new bin, new smart collection, label), the items as cards or rows, an info strip and a
// smart-collection editor. Its state is plain JSON (BinState of march/video/pro/bins).
//
// Props shown below: value / bind:value, media, fps, bin / bind:bin, view / bind:view, selected / bind:selected,
// onOpen, onRemove, onImport, onMove, tree, smart, breadcrumb, toolbar, labelMenu, info, rating, scrub, smartEditor,
// fields, treeHeight, readonly, motion, labels and class. Items dragged out carry CLIP_MIME for a timeline.
// Row: a layout helper for this page only; a small caption above each demonstration.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

const MEDIA = [
  { id: "a", src: appUrl("media/video.webm"), kind: "video", duration: 12, name: "Bir gün", meta: { thumb: appUrl("media/dusk.jpg"), camera: "A" } },
  { id: "b", src: appUrl("media/hadi-waves.webm"), kind: "video", duration: 8, name: "Dalgalar", meta: { thumb: appUrl("media/hadi-waves.jpg"), camera: "B" } },
  { id: "c", src: appUrl("media/melody.wav"), kind: "audio", duration: 21, name: "Melodi" },
]
const STATE = (): BinState => ({
  bins: [{ id: "root", name: "Proje", items: ["c"] }, { id: "shots", name: "Çekimler", parent: "root", color: "cat-2", items: ["a", "b"] }],
  items: [
    { id: "a", kind: "media", ref: "a", name: "Bir gün", rating: 4, meta: { camera: "A" } },
    { id: "b", kind: "media", ref: "b", name: "Dalgalar", meta: { camera: "B" } },
    { id: "c", kind: "media", ref: "c", name: "Melodi" },
  ],
  smart: [{ id: "cam-a", name: "A kamerası", match: "all", rules: [{ field: "meta.camera", op: "is", value: "A" }] }],
})

export function MediaBinsLab() {
  let $bins = STATE()
  let $bin = "shots"
  let $view: "grid" | "list" = "grid"
  let $selected: string[] = []
  let $event = "yok"
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="bind:value, media, fps, bind:bin, bind:view, bind:selected, events, toolbar parts, fields, treeHeight, labels, class">
      {/* toolbar: only search and the view switch. fields: what smart rules can test. labels: every text, here the
          panel's name, the search hint and the empty text. */}
      <span class="lab-main"><MediaBins bind:value={$bins} media={MEDIA} fps={25} bind:bin={$bin} bind:view={$view} bind:selected={$selected}
        toolbar={["search", "view", "newBin"]} fields={["name", "kind", "duration", "meta.camera"]} treeHeight={200} class="my-bins"
        labels={{ panel: "Lab klasörleri", search: "Çekim ara", empty: "Burada çekim yok" }}
        onOpen={(item) => { $event = `açıldı ${item.name}` }} onMove={(ids, to) => { $event = `taşındı ${ids.length} → ${to}` }}
        onRemove={(ids) => { $event = `silme ${ids.length}` }} onImport={(files) => { $event = `içe aktarma ${files.length}` }} /></span>
      <span class="lab-main-state">{() => `klasör ${$bin} · görünüm ${$view} · seçili ${$selected.length} · ${$event} · sürükleme türü ${CLIP_MIME}`}</span>
    </Row>
    <Row title="tree / smart / breadcrumb / info / rating / scrub / labelMenu / smartEditor false, view list, readonly, motion false">
      {/* Every part off: only the items stay. readonly: browse and select, no changes. motion={false}: nothing moves. */}
      <span class="lab-bare"><MediaBins value={STATE()} media={MEDIA} bin="shots" view="list" tree={false} smart={false} breadcrumb={false}
        toolbar={false} info={false} rating={false} scrub={false} labelMenu={false} smartEditor={false} readonly motion={false} /></span>
    </Row>
  </div>
}
