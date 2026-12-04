import { QualityCompare, type QualityResult } from "march/library"
import { Card, Slider, Segmented, Field, Button, Badge } from "march/ui"
import { paintScene, toBlob } from "./pictures.ts"

// PhotoUpload: the real-life QualityCompare example, shrinking a profile photo before it is uploaded.
// What it shows: the person picks a quality and a format (WebP or JPEG); the photo is compressed with those settings and
// QualityCompare shows the original and the compressed copy together (a slider and a difference map), scores them, and
// when the copy looks the same it says so ("same quality, a smaller file"). The upload button follows that verdict.
// Props / APIs shown here: a and b (original and copy), views (which comparison views the switch offers), labels (your
// own names for the two sides) and onResult (receives the result: scores, verdict and a suggestion with `keepB`).
// How to use it as a reference: copy the Compare function for any "is the smaller file good enough?" question and read
// result.suggestion.keepB: it is true when the copy is smaller and the difference is not visible.
// The same photo is used every time; it is painted once on a canvas and converted to a PNG.
const original = toBlob(paintScene())

// Compresses the original with the chosen quality and format, then draws the comparison. It is an async component: the
// image has to be decoded and re-encoded first. The steps: decode the PNG, draw it on a canvas of the same size, and ask
// the canvas for a Blob in the chosen format at quality / 100 (this is the copy, `b`).
async function Compare(p: { quality: number; format: string; onResult: (r: QualityResult) => void }) {
  const a = await original
  const img = document.createElement("canvas")
  const bmp = await createImageBitmap(a)
  img.width = bmp.width; img.height = bmp.height
  img.getContext("2d")!.drawImage(bmp, 0, 0)
  const b = await toBlob(img, `image/${p.format}`, p.quality / 100)
  // views: only the slider and the difference map. onResult: passes the result up to the page. labels: the names of the
  // two sides, the copy's name is the chosen format.
  return <QualityCompare a={a} b={b} views={["split", "diff"]} onResult={p.onResult} labels={{ a: "Özgün PNG", b: p.format.toUpperCase() }} />
}

export function PhotoUpload() {
  // The chosen quality (percent) and format, and the latest comparison result (null until the first one arrives).
  let $quality = 70
  let $format = "webp"
  // "as" keeps the type wide: the result arrives later through onResult, TypeScript would otherwise narrow it to null
  let $result = null as QualityResult | null
  // True when QualityCompare advises keeping the smaller copy (it is smaller and no difference is visible).
  const $ok = !!$result?.suggestion?.keepB
  return <Card title="Profil fotoğrafı">
    <div sx={{ flex: "col", gap: 3 }}>
      {/* The two settings: a slider for the quality (the thumb's value is shown as a percent) and a switch for the format. */}
      <div sx={{ flex: ["row", "wrap"], gap: 3 }}>
        <Field label="Kalite"><Slider min={20} max={95} step={5} bind:value={$quality} format={(v: number) => `%${v}`} /></Field>
        <Segmented aria-label="Biçim" options={[{ value: "webp", label: "WebP" }, { value: "jpeg", label: "JPEG" }]} bind:value={$format} />
      </div>
      {/* The comparison. The function child runs again when the quality or the format changes, so the copy is made
          again and compared again. */}
      {() => <Compare quality={$quality} format={$format} onResult={(r) => $result = r} />}
      {/* The decision row: the button is disabled until a result exists, and its text and the badge follow the advice. */}
      <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
        <Button variant="primary" disabled={!$result}>{$ok ? "Küçük olanı yükle" : "Özgün olanı yükle"}</Button>
        <Badge tone={$ok ? "success" : "warn"}>{$ok ? "Fark görünmüyor" : "Kalite düşüyor"}</Badge>
      </div>
    </div>
  </Card>
}
