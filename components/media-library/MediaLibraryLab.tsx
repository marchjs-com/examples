import { MediaLibrary } from "march/library"
import { Button, Card, Segmented } from "march/ui"
import { createMediaLibrary, type MediaAsset } from "march/media-lib"

// MediaLibraryLab: every MediaLibrary prop in one place, the full-featured reference example.
// Props shown here: library, kind (a list), view (a live accessor), size, select, bind:value, onOpen, onPick,
// onImport, folders (opens a folder), tags (starts filtered), search, sort, order, duplicates, details, import,
// accept, actions (built-ins, a replaced built-in and an action of your own), empty (your own empty state), labels
// (static texts and the count function), motion and class.
// Use it to look up a prop, to see how the pieces fit, and as the fixture MediaLibraryLab.test.tsx checks.
// The library is filled here with pictures painted on a canvas and one tone rendered with OfflineAudioContext, so no
// file is needed. Two of the pictures are the same image in two sizes, so the duplicates finder has something to find.

// A shared in-memory library, exported so the test can use the same one. `store: "memory"` keeps nothing in the
// browser between loads; `name` keeps this library apart from the others.
export const lab = createMediaLibrary({ store: "memory", name: "media-library-lab" })
// Paints a gradient picture with a caption and returns it as a PNG blob (the sample images come from this).
const picture = (hue: number, text: string, w: number, h: number): Promise<Blob> => new Promise((done) => {
  const c = document.createElement("canvas")
  c.width = w; c.height = h
  const g = c.getContext("2d")!
  const s = g.createLinearGradient(0, 0, 0, h)
  s.addColorStop(0, `hsl(${hue} 80% 65%)`); s.addColorStop(1, `hsl(${(hue + 40) % 360} 70% 35%)`)
  g.fillStyle = s; g.fillRect(0, 0, w, h)
  g.fillStyle = "white"; g.font = `700 ${Math.round(h / 6)}px system-ui`; g.fillText(text, w * 0.08, h * 0.85)
  c.toBlob((b) => done(b!), "image/png")
})
// Renders a one-second decaying tone offline and writes it as a 16-bit mono WAV file (the 44-byte header followed by
// the samples). Returns null where OfflineAudioContext does not exist, and the Lab then simply has no sound.
const beep = async (): Promise<Blob | null> => {
  if (typeof OfflineAudioContext === "undefined") return null
  const ctx = new OfflineAudioContext(1, 22050, 22050), o = ctx.createOscillator(), g = ctx.createGain()
  o.frequency.value = 660; g.gain.setValueAtTime(0.4, 0); g.gain.exponentialRampToValueAtTime(0.001, 0.9)
  o.connect(g).connect(ctx.destination); o.start(); o.stop(1)
  const buf = await ctx.startRendering(), d = buf.getChannelData(0), out = new DataView(new ArrayBuffer(44 + d.length * 2))
  const w = (o: number, s: string) => { for (let i = 0; i < s.length; i++) out.setUint8(o + i, s.charCodeAt(i)) }
  w(0, "RIFF"); out.setUint32(4, 36 + d.length * 2, true); w(8, "WAVEfmt "); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true)
  out.setUint32(24, 22050, true); out.setUint32(28, 44100, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true); w(36, "data"); out.setUint32(40, d.length * 2, true)
  d.forEach((v, i) => out.setInt16(44 + i * 2, v * 0x7fff, true))
  return new Blob([out], { type: "audio/wav" })
}
// `ready` resolves when the sample content is stored; the test awaits it before it looks at the tiles.
// lab.add(blob, meta): meta can carry a name, a folder path, tags, a star, a duration and a `source` (where the item
// came from, used for the "remix of ..." credit). The two "Kopya" pictures draw the same scene at two sizes, which is
// what the duplicates finder detects.
export const ready = (async () => {
  await lab.add(await picture(20, "Gün batımı", 900, 600), { name: "Gün batımı.png", folder: "/Gezi", tags: ["deniz"], starred: true })
  await lab.add(await picture(200, "Kıyı", 600, 900), { name: "Kıyı.png", folder: "/Gezi/2026", tags: ["deniz"] })
  await lab.add(await picture(140, "Orman", 800, 800), { name: "Orman.png", folder: "/Gezi", tags: ["doğa"], source: { from: "photo-editor", author: "Can" } })
  await lab.add(await picture(270, "Kopya", 800, 600), { name: "Lavanta.png", folder: "/" })
  await lab.add(await picture(270, "Kopya", 400, 300), { name: "Lavanta (küçük).png", folder: "/İndirilenler" })
  const s = await beep()
  if (s) await lab.add(s, { name: "Zil.wav", folder: "/Sesler", tags: ["bildirim"], duration: 1 })
})()

export function MediaLibraryLab() {
  // `$ids`: the selected ids (bind:value). `$view`: the layout the Segmented switch chooses. `$log`: the last event.
  let $ids: string[] = []
  let $view = "grid"
  let $log = "—"
  // A second, empty library for the "empty state" example at the bottom.
  const empty = createMediaLibrary({ store: "memory", name: "media-library-lab-empty" })
  // The action bar. A string is a built-in action (star, rename, tag, move, download). An object with a built-in id
  // REPLACES that built-in: here "delete" only writes to the log instead of deleting, and it gets a new label (the
  // Delete key and the toast follow it too). An object with a new id adds an action of your own, here one that lists
  // the names of the selected assets. `run(assets, library)` receives the selected assets.
  const actions = ["star", "rename", "tag", "move", "download",
    { id: "delete", label: "Arşivle", run: (as: MediaAsset[]) => { $log = `Arşivlendi: ${as.map((a) => a.name).join(", ")}` } },
    { id: "names", label: "Adları yaz", run: (as: MediaAsset[]) => { $log = as.map((a) => a.name).join(" · ") } }] as const
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The view switch lives outside the library. It writes `$view`, and the library reads it through the `view`
        accessor below, so the layout changes without remounting. The class is a hook for the tests. */}
    <Segmented class="lab-view" bind:value={$view} options={[{ value: "grid", label: "Izgara" }, { value: "list", label: "Liste" }, { value: "masonry", label: "Duvar" }]} />
    {/* The full library. Prop by prop:
        - library: which library to show (the default is the app's shared IndexedDB library).
        - kind={["image", "audio"]}: only these kinds, so the video filter is gone and the kind switch has two options.
        - view / size: the layout (a function, so it follows the switch above) and the tile width ("sm").
        - select="multiple" + bind:value: many tiles can be selected; the ids are mirrored in `$ids`.
        - onOpen (Enter or double click), onPick (every selection change), onImport (after an import) report events.
        - folders="/": the folder tree opens at the root. tags={["deniz"]}: starts filtered by that tag chip.
        - search="": the search box starts empty. sort="name" order="asc": starts sorted by name, A to Z.
        - duplicates / details / import: the duplicates finder, the details pane and the Import button all on.
        - accept: which files the import chooser offers (as in the accept attribute of a file input).
        - actions: the list built above. labels: replace the count line (a function of items and selected) and the
          import button's text. motion={{ enter: false }}: no entrance animation; the other motions stay on. */}
    <MediaLibrary class="lab-full" library={lab} kind={["image", "audio"]} view={() => $view as "grid"} size="sm" select="multiple" bind:value={$ids}
      onOpen={(a: MediaAsset) => { $log = `Açıldı: ${a.name}` }} onPick={(as: MediaAsset[]) => { $log = `${as.length} seçili` }}
      onImport={(as: MediaAsset[]) => { $log = `${as.length} dosya eklendi` }}
      folders="/" tags={["deniz"]} search="" sort="name" order="asc" duplicates details import accept="image/*,audio/*"
      actions={actions} labels={{ count: (n: number, s: number) => `${n} öğe · ${s} seçili`, import: "Ekle" }}
      motion={{ enter: false }} />
    {/* The last event, so you can see onOpen / onPick / onImport and the custom actions work. */}
    <p class="lab-log">{() => $log}</p>
    {/* An empty library on a dark theme (m:theme="night"). `empty` replaces the built-in empty state with your own
        node (a message and a button here); details={false} hides the pane and motion={false} stops every animation. */}
    <Card m:theme="night">
      <MediaLibrary class="lab-empty" library={empty} details={false} motion={false}
        empty={<div sx={{ flex: "col", gap: 1 }}><strong>Arşiv boş</strong><Button size="sm">Örnek ekle</Button></div>} />
    </Card>
  </div>
}
