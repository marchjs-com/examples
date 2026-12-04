import { MediaBins } from "march/components/video/media-bins"
import { addBin, addItem, type BinState, type BinItem } from "march/video/pro/bins"
import { Button, Badge } from "march/ui"
import { appUrl } from "march/base"

// ArchiveShelf: a documentary team's footage archive, the panel an assistant editor lives in.
// Shots are logged with camera, scene and take (shown and edited in the info strip under the cards), interviews are
// rated, and two smart collections fill themselves: "A kamerası" (meta.camera is A) and "Uzun çekimler" (duration
// over 10 s). Search forgives a typo ("dalgalr" finds "Dalgalar"). Files dropped from the computer land in the open
// bin through onImport (here we log them as stand-ins: a real app uploads and probes them first). "Yeni teslim" adds
// a bin for today's delivery with march/video/pro/bins' pure helpers, so the state stays plain JSON you can save.
// Use this pattern for any media library with logging: bins + metadata + smart collections + imports.
export function ArchiveShelf() {
  let $media = [
    { id: "int-1", src: appUrl("media/video.webm"), kind: "video", duration: 12, fps: 25, name: "Röportaj: balıkçı", meta: { thumb: appUrl("media/dusk.jpg"), camera: "A", scene: "4", take: 2 } },
    { id: "sea", src: appUrl("media/hadi-waves.webm"), kind: "video", duration: 8, fps: 25, name: "Dalgalar", meta: { thumb: appUrl("media/hadi-waves.jpg"), camera: "B", scene: "2", take: 1 } },
    { id: "song", src: appUrl("media/melody.wav"), kind: "audio", duration: 21, name: "Akşam şarkısı" },
  ]
  let $bins: BinState = {
    bins: [
      { id: "root", name: "Arşiv", items: [] },
      { id: "int", name: "Röportajlar", parent: "root", color: "cat-2", items: ["int-1"] },
      { id: "broll", name: "Ara görüntü", parent: "root", color: "cat-5", items: ["sea"] },
      { id: "audio", name: "Ses", parent: "root", color: "cat-7", items: ["song"] },
    ],
    items: [
      { id: "int-1", kind: "media", ref: "int-1", name: "Röportaj: balıkçı", rating: 5, tags: ["röportaj", "liman"], meta: { camera: "A", scene: "4", take: 2 } },
      { id: "sea", kind: "media", ref: "sea", name: "Dalgalar", rating: 3, tags: ["deniz"], meta: { camera: "B", scene: "2", take: 1 } },
      { id: "song", kind: "media", ref: "song", name: "Akşam şarkısı", tags: ["müzik"] },
    ],
    smart: [
      { id: "a-cam", name: "A kamerası", match: "all", rules: [{ field: "meta.camera", op: "is", value: "A" }] },
      { id: "long", name: "Uzun çekimler", match: "all", rules: [{ field: "duration", op: ">", value: 10 }] },
    ],
  }
  let $last = "—"
  // A dropped file becomes a media item and an item of the open bin (addItem keeps the state immutable).
  const importFiles = (files: File[], bin: string) => {
    for (const f of files) {
      const id = `f-${f.name}`
      $media = [...$media, { id, src: "", kind: f.type.startsWith("audio") ? "audio" : "video", duration: 0, fps: 25, name: f.name, meta: { thumb: "", camera: "", scene: "", take: 0 } }]
      $bins = addItem($bins, "media", id, f.name, bin)
    }
    $last = `${files.length} dosya alındı`
  }
  const newDelivery = () => { const r = addBin($bins, "Yeni teslim", "root", "cat-3"); $bins = r.state; $last = "Yeni teslim klasörü açıldı" }
  return <div sx={{ flex: "col", gap: 2, p: 3 }}>
    <div sx={{ flex: "row", gap: 2 }}>
      <Button size="sm" variant="secondary" on:click={newDelivery}>Yeni teslim</Button>
      <Badge size="xs" tone="info">{() => $last}</Badge>
    </div>
    {/* fields: what smart-collection rules can test (our logging fields). onOpen: an editor loads the item into its
        source monitor; onRemove: the app decides (here we only log it). */}
    <MediaBins bind:value={$bins} media={() => $media} fps={25}
      fields={["name", "kind", "rating", "tags", "duration", "meta.camera", "meta.scene", "meta.take"]}
      onImport={importFiles} onOpen={(item: BinItem) => { $last = `Açıldı: ${item.name}` }} onRemove={(ids) => { $last = `Silme isteği: ${ids.length} öge` }} />
  </div>
}
