// SizeTargetLab: the full-featured SizeTarget example; it uses every prop at least once.
//
// Props shown here: file, targets (your own presets), target, customBytes, accept, prefer, maxWidth, maxHeight,
// library (Save to library), compare, download, compress (your own compressor), options, motion, onDone, onError,
// labels and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// SizeTargetLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
//
// The Lab passes its own `compress` function, so it runs in a moment and the same way on every machine: it pretends to
// compress by cutting the file to 40 % of its size. In an app you leave `compress` out and the real compressTo of
// march/media-tools/compress runs (image quality search, video and audio re-encoding).
import { SizeTarget } from "march/library"
import type { CompressOptions, CompressResult, SizeTargetPreset } from "march/media-tools/compress"

// Your own presets: an id, a label and the bytes (null = the custom size the person types). `kinds` limits a preset to
// some kinds of file ("image", "video", "audio").
const PRESETS: SizeTargetPreset[] = [
  { id: "sms", label: "MMS", bytes: 300 * 1024 },
  { id: "forum", label: "Forum eki", bytes: 2 * 1024 * 1024 },
  { id: "custom", label: "Özel", bytes: null },
]

// The stand-in compressor: same signature as compressTo (blob, options) → result. It reports progress, waits 300 ms
// (so the progress ring shows) and returns the first 40 % of the bytes as the "compressed" file.
async function fakeCompress(blob: Blob, o: CompressOptions): Promise<CompressResult> {
  o.onProgress?.(0.5)
  await new Promise((r) => setTimeout(r, 300))
  const out = blob.slice(0, Math.round(blob.size * 0.4), blob.type)
  return { blob: out, bytes: out.size, original: blob.size, width: 0, height: 0, quality: 0.8, ratio: out.size / blob.size, passes: 1, fits: out.size <= o.targetBytes, type: blob.type }
}

export function SizeTargetLab() {
  // A 1 MB file to start with: empty bytes typed as a PNG (the stand-in compressor does not read them).
  const file = new File([new Uint8Array(1024 * 1024)], "rapor-ekleri.png", { type: "image/png" })
  // What the callbacks saw, and the number of files "saved to the library".
  let $log = "—"
  let $saved = 0
  // A library is anything with add(blob, meta): here a counter. With march/media-lib it is mediaLibrary().
  const library = { add: async () => { $saved = $saved + 1 } }
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* SizeTarget:
          - file: the file it starts with; accept: the file types the drop zone takes.
          - targets / target: your presets and the one chosen first; customBytes: where the custom size starts.
          - prefer: "quality" or "speed"; maxWidth / maxHeight: the largest picture (never upscaled).
          - library: shows "Save to library"; compare: the before / after slider (images); download: the Download button.
          - compress: your own compressor; options: passed on to it (here the image type to write).
          - motion={false}: the gauge jumps instead of gliding (reduced motion does the same).
          - onDone / onError: the result or the failure; labels: every text; class: a class on the root. */}
    <SizeTarget
      class="lab-size"
      file={file}
      accept="image/*"
      targets={PRESETS}
      target="sms"
      customBytes={500 * 1024}
      prefer="speed"
      maxWidth={1024}
      maxHeight={1024}
      library={library}
      compare={false}
      download
      compress={fakeCompress}
      options={{ type: "image/webp" }}
      motion={false}
      onDone={(r) => { $log = `bitti: ${Math.round(r.bytes / 1024)} KB, ${r.fits ? "sığdı" : "sığmadı"}` }}
      onError={(e) => { $log = `hata: ${String(e)}` }}
      labels={{ title: "Eki küçült", compress: "Küçült", again: "Yeniden küçült", fits: "Sığıyor", over: "Fazla büyük" }}
    />
    <p class="lab-log">{$log}</p>
    <p class="lab-saved">Kitaplıkta {$saved}</p>
  </div>
}
