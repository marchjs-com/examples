import { CurveEditor, ImageView, identityCurves, type CurvesParams, type CurveChannel } from "march/photo"
import { Segmented } from "march/ui"
import { rasterFrom, histogram } from "march/image"
import { samplePhoto } from "march/image/samples"
import { curves } from "march/image/ops/curves"

// ToneStudio: the tone panel of a photo editor. Ready-made looks, curves channel by channel, and the photo's own
// histogram drawn behind the curve so you can see where the tones are.
// While you drag, the picture follows with a cheap preview; when you let go, "kaydedildi" (saved) is shown. onCommit is
// where a real editor would start the full-size render.
// Use this pattern when a curve edits a photo live: keep the cheap preview on every move and do the expensive work once.
const PHOTO = samplePhoto("food", 800)
// The histogram is counted once, from a small copy of the photo (long side 400 px): it is only a backdrop, so the
// small copy is plenty.
const HIST = histogram(rasterFrom(PHOTO, { maxSide: 400 }))
// The ready-made looks: each is a full set of curves ("doğal" natural, "kontrast" contrast, "soluk" faded,
// "sıcak" warm). Warm lifts red and lowers blue; the others only change the master curve.
const LOOKS: Record<string, CurvesParams> = {
  doğal: identityCurves(),
  kontrast: { ...identityCurves(), rgb: [[0, 0], [0.25, 0.18], [0.75, 0.83], [1, 1]] },
  soluk: { ...identityCurves(), rgb: [[0, 0.12], [0.5, 0.52], [1, 0.93]] },
  sıcak: { ...identityCurves(), r: [[0, 0], [0.5, 0.57], [1, 1]], b: [[0, 0], [0.5, 0.43], [1, 1]] },
}

export function ToneStudio() {
  // Reactive state: the picked look's name, the curves themselves, the channel being edited, the status text, and
  // whether a drag is in progress (it tells the picture to use its smaller, faster preview).
  let $look = "kontrast"
  let $c: CurvesParams = LOOKS.kontrast!
  let $channel: CurveChannel = "rgb"
  let $saved = "henüz kaydedilmedi"
  let $dragging = false
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* The photo through the curves op. dragging={$dragging}: while true the view draws a smaller preview and switches to
        the full image on release. ratio / fit="cover" give a square crop without squashing. */}
    <ImageView src={PHOTO} ops={[curves($c)]} dragging={$dragging} alt="Kahvaltı masası" ratio="1 / 1" fit="cover" />
    {/* The look picker: choosing a look replaces the whole curve set, and the curve glides to it. Segmented's onChange
        receives the chosen option. */}
    <Segmented options={Object.keys(LOOKS)} bind:value={$look} onChange={(k: string) => $c = LOOKS[k]!} aria-label="Hazır görünüm" />
    {/* The editor. bind:value / bind:channel: two-way links to the curves and to the channel picker. histogram: the
        photo's tones drawn behind the plot. onChange runs on every move (a drag has started: use the preview);
        onCommit runs once when it is finished (back to full quality, and the "saved" text). */}
    <CurveEditor bind:value={$c} bind:channel={$channel} histogram={HIST}
      onChange={() => $dragging = true}
      onCommit={() => { $dragging = false; $saved = `${$channel.toUpperCase()} eğrisi kaydedildi` }} />
    <span sx={{ text: "sm", color: "muted" }}>{$saved}</span>
  </div>
}
