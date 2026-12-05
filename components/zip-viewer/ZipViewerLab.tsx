// ZipViewerLab: the full-featured ZipViewer example; it uses every prop at least once.
//
// Props shown here: src, name, preview, view, labels (summary, back, failed, loading) and class. The reader helper
// zipEntries is used once too (the archive's directory as plain data).
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// ZipViewerLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { ZipViewer, zipEntries } from "march/files"
import { Segmented } from "march/ui"

// A tiny zip writer with "stored" entries (method 0: the bytes as they are). Local header + bytes per entry, then the
// central directory and the end record. The CRC is left 0: the viewer does not check it (a real zip tool writes it).
function storedZip(files: [string, string][]): Uint8Array {
  const enc = new TextEncoder(), parts: Uint8Array[] = [], central: Uint8Array[] = []
  const le = (n: number, w: number) => { const a = new Uint8Array(w); for (let i = 0; i < w; i++) a[i] = (n >>> (8 * i)) & 255; return a }
  const date = ((2026 - 1980) << 9) | (12 << 5) | 5, time = (10 << 11) | (30 << 5)
  let offset = 0
  for (const [name, text] of files) {
    const nm = enc.encode(name), data = enc.encode(text)
    const local = [le(0x04034b50, 4), le(20, 2), le(0, 2), le(0, 2), le(time, 2), le(date, 2), le(0, 4), le(data.length, 4), le(data.length, 4), le(nm.length, 2), le(0, 2), nm, data]
    central.push(le(0x02014b50, 4), le(20, 2), le(20, 2), le(0, 2), le(0, 2), le(time, 2), le(date, 2), le(0, 4), le(data.length, 4), le(data.length, 4), le(nm.length, 2), le(0, 2), le(0, 2), le(0, 2), le(0, 2), le(0, 4), le(offset, 4), nm)
    for (const p of local) { parts.push(p); offset += p.length }
  }
  const size = central.reduce((s, p) => s + p.length, 0)
  const end = [le(0x06054b50, 4), le(0, 2), le(0, 2), le(files.length, 2), le(files.length, 2), le(size, 4), le(offset, 4), le(0, 2)]
  const all = [...parts, ...central, ...end], out = new Uint8Array(all.reduce((s, p) => s + p.length, 0))
  let at = 0
  for (const p of all) { out.set(p, at); at += p.length }
  return out
}

const ZIP = storedZip([
  ["beni-oku.md", "# Laboratuvar arşivi\n\nÜç dosya, bir klasör.\n"],
  ["veri.json", JSON.stringify({ sürüm: 3, etiketler: ["zip", "önizleme"] })],
  ["belgeler/plan.txt", "1. Arşivi oku\n2. Dosyayı aç\n3. Geri dön\n"],
])
// Not a zip at all: the viewer says so with labels.failed.
const BROKEN = new TextEncoder().encode("bu bir zip değil, sadece metin")

export function ZipViewerLab() {
  let $view: "list" | "grid" = "list"
  return <div sx={{ flex: "col", gap: 3 }}>
    <Segmented size="sm" aria-label="Görünüm" bind:value={$view} options={[{ value: "list", label: "Satırlar" }, { value: "grid", label: "Kutucuklar" }]} />
    {/* The props, group by group:
        - src: the archive's bytes (also an ArrayBuffer or a Blob / File); name: the title and the path's root.
        - view: FileExplorer's "list" (default) or "grid"; a function here, so the Segmented switches it live.
        - preview: true by default (open a file in a FilePreview); the second viewer turns it off.
        - labels: every text; summary(files, size, saved) is a function, size and saved come formatted.
        - class: our class on the root (the tests find this viewer by it). */}
    <ZipViewer class="lab-zip" src={ZIP} name="lab.zip" view={() => $view} preview
      labels={{
        summary: (files: number, size: string, saved: string) => `${files} dosya, açılınca ${size}, kazanç ${saved}`,
        back: "Arşive dön", failed: "Bu dosya zip değil ya da bozuk", loading: "Açılıyor…",
      }} />
    {/* A listing only: preview={false}, tiles. Opening a file does nothing; the folders still open. */}
    <ZipViewer class="lab-zip-grid" src={ZIP} name="yalnız-liste.zip" view="grid" preview={false} />
    {/* A damaged archive: the failed label in words, never a crash. */}
    <ZipViewer class="lab-zip-bad" src={BROKEN} name="bozuk.zip" labels={{ failed: "Bu dosya zip değil ya da bozuk" }} />
    {/* zipEntries reads the directory without any component: names, sizes, methods, dates, offsets. */}
    <p sx={{ text: "sm", color: "muted" }}>{`zipEntries: ${zipEntries(ZIP).map((e) => `${e.name} (${e.size} B)`).join(", ")}`}</p>
  </div>
}
