import { QualityCompare, type CompareView, type QualityResult } from "march/library"
import type { Suggestion } from "march/media-tools/quality"
import { Card, Segmented, Toggle, Slider, Field, Badge } from "march/ui"
import { animate } from "march/motion"
import { paintScene, toBlob, clipPair, tunePair } from "./pictures.ts"

// QualityCompareLab: every QualityCompare prop in one place, the full-featured reference example.
// Props shown here: a / b, kind, sizeA / sizeB, view (bind:view) and onViewChange, views, scores, meter, chart,
// suggestion (your own drawing), samples, size, heatFloor, flickerMs, levelMatch, motion, needleMotion (a bouncing
// needle on the motion engine), labels, onResult and class.
// Use it to look up a prop, to compare an image, a video and a sound, to flip each option and see what it changes, and as
// the fixture QualityCompareLab.test.tsx checks. The material is made in the page (see pictures.ts), so no file is needed.
// The controls at the top change the props; the comparison is made again with the new values each time.
type Kind = "image" | "video" | "audio"

// Makes the original (a) and the copy (b) for the chosen kind. quality is a slider value from 10 to 95.
// - video: a canvas animation recorded at a high and a low bitrate (the low one grows with the slider).
// - audio: a tune and its rougher, smaller copy (the slider does not matter here).
// - image: a painted scene as a PNG, and the same scene as a JPEG at quality / 100.
async function pairFor(kind: Kind, quality: number) {
  if (kind === "video") return clipPair(Math.round(quality * 40_000))
  if (kind === "audio") return tunePair()
  return { a: await toBlob(paintScene()), b: await toBlob(paintScene(), "image/jpeg", quality / 100) }
}

// An async component: builds the pair (a video takes about two seconds to record), then draws whatever `render` gives
// back. When the browser cannot record video there is no pair, and a warning badge is shown instead.
async function Pair(p: { kind: Kind; quality: number; render: (a: Blob, b: Blob) => unknown }) {
  const pair = await pairFor(p.kind, p.quality)
  return pair ? p.render(pair.a, pair.b) : <Badge tone="warn">Bu tarayıcı video kaydedemiyor</Badge>
}

export function QualityCompareLab() {
  // The control values: the medium, the copy's quality, the current view (two-way), three on / off switches, motion, and
  // the heat map's floor (the similarity value that is painted fully red).
  let $kind: Kind = "image"
  let $quality = 40
  let $view: CompareView = "split"
  let $views = true
  let $scores = true
  let $meter = true
  let $motion = true
  let $heatFloor = 0.6
  // What the callbacks report: the last verdict with its score (onResult) and how many times the view changed.
  let $last = "—"
  let $changes = 0
  // the needle bounces in on the motion engine
  // needleMotion: your own animation for the meter's needle. It receives the needle element, the start and end positions
  // in percent and whether the page is right-to-left; this one makes the needle overshoot and settle ("bounce" easing,
  // 1200 ms) instead of the default 900 ms glide.
  const bounce = (el: Element, from: number, to: number, rtl: boolean) =>
    animate(el, { transform: [`translateX(${rtl ? -from : from}%)`, `translateX(${rtl ? -to : to}%)`] }, { duration: 1200, easing: "bounce" })
  // suggestion: a function that draws your own size advice. It receives the suggestion (its text, its percent and whether
  // to keep the copy) and returns a node; here a badge, green when the copy should be kept and amber when not.
  const advice = (s: Suggestion) => <Badge class="lab-suggest" tone={s.keepB ? "success" : "warn"}>{s.text} · %{s.percent}</Badge>
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The control panel: medium, copy quality, heat-map floor and four switches (the view switch, the score panel, the
        meter and motion). */}
    <Card>
      <div sx={{ flex: ["row", "wrap"], gap: 3 }}>
        <Segmented aria-label="Ortam" options={[{ value: "image", label: "resim" }, { value: "video", label: "video" }, { value: "audio", label: "ses" }]} bind:value={$kind} />
        <Field label="B kalitesi"><Slider min={10} max={95} step={5} bind:value={$quality} /></Field>
        <Field label="Isı tabanı"><Slider min={0.3} max={0.95} step={0.05} bind:value={$heatFloor} /></Field>
        <Toggle label="Görünüm seçici" bind:value={$views} />
        <Toggle label="Puanlar" bind:value={$scores} />
        <Toggle label="Gösterge" bind:value={$meter} />
        <Toggle label="Hareket" bind:value={$motion} />
      </div>
    </Card>
    {/* The function child runs again whenever a control changes. It reads every value into a local constant first, so the
        function depends on all of them, then builds the pair and draws QualityCompare. */}
    {() => {
      const kind = $kind, quality = $quality, views = $views, scores = $scores, meter = $meter, motion = $motion, heatFloor = $heatFloor
      // Prop by prop (for the QualityCompare below):
      // - a / b: the original and the copy. kind: image, video or audio (the default "auto" would find it from the
      // Blob type). sizeA / sizeB: the file sizes in bytes, used for the size advice.
      // - bind:view: the current view, two-way with `$view`. onViewChange: called when the person switches it (counted).
      // - views: the view switch's options, or false to hide the switch. scores: the numbers panel. meter: the
      // verdict needle. chart: the per-frame similarity line (videos only).
      // - suggestion: the drawing function above. samples: how many video frames are compared. size: the width in
      // pixels the pictures are compared at. heatFloor: the similarity drawn fully red in the heat map.
      // - flickerMs: how long each side stays in the flicker view. levelMatch: for sound, play A and B at the same loudness.
      // - motion: false stops the needle glide and the automatic flicker. needleMotion: the bounce above.
      // - labels: your own texts: the two sides, the four views and the verdict named "identical".
      // - onResult: the finished result; the Lab writes the verdict and a score (SSIM, or the signal-to-noise ratio
      // for sound).
      return <Pair kind={kind} quality={quality} render={(a, b) =>
        <QualityCompare class="lab-qc" a={a} b={b} kind={kind} sizeA={a.size} sizeB={b.size}
          bind:view={$view} onViewChange={() => $changes++} views={views ? ["split", "side", "diff", "flicker"] : false}
          scores={scores} meter={meter} chart suggestion={advice} samples={8} size={360} heatFloor={heatFloor}
          flickerMs={500} levelMatch motion={motion} needleMotion={bounce}
          labels={{ a: "Özgün", b: "Kopya", split: "Kaydır", side: "Yan yana", diff: "Fark", flicker: "Göz kırp", verdicts: { identical: "Birebir" } }}
          onResult={(r: QualityResult) => $last = `${r.verdict} · ${r.ssim?.toFixed(3) ?? r.snr?.toFixed(1)}`} />} />
    }}
    {/* The two callback values, printed so you can see them change. The classes are hooks for the tests. */}
    <p sx={{ color: "muted" }} class="lab-view">Görünüm: {$view} · değişti: {$changes} · sonuç: <span class="lab-last">{$last}</span></p>
  </div>
}
