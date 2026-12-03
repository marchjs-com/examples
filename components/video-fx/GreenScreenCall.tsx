import { VideoFx } from "march/studio"
import { ChoicePicker, Slider } from "march/ui"
import { demoScene } from "march/vfx/demo"
import { onCleanup } from "march"
import { chromaKey } from "march/vfx/filters/chroma-key"

// GreenScreenCall: a video call where you choose what is behind you.
// The "camera" is a presenter in front of a green screen, drawn in code (march/vfx/demo "greenscreen"; with a real
// camera you would pass its MediaStream as source). The chroma key removes the green with soft edges and spill
// removal, then puts one of three backgrounds behind: a second clip (a city at dusk, given as a named input), a blur
// of the room, or a plain colour. The edge slider is the filter's softness param.
// Use this pattern for virtual backgrounds, product shots or any keyed picture over another source.
export function GreenScreenCall() {
  let $bg = "input"
  let $soft = 0.25
  // Two canvases drawn on the shared demo clock: the presenter and the background clip.
  const camera = document.createElement("canvas"), city = document.createElement("canvas")
  const a = demoScene(camera, { scene: "greenscreen", width: 640, height: 360 })
  const b = demoScene(city, { scene: "city", width: 640, height: 360 })
  onCleanup(() => { a.stop(); b.stop() })
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    {/* inputs: named extra sources a filter can read. chromaKey's background input is called "background".
        bg picks what goes behind: "input" (that clip), "blur" (a blur of the subject's own room) or "color". */}
    <VideoFx source={camera} inputs={{ background: city }} ratio="16 / 9"
      filters={() => [chromaKey({ key: "#00b140", softness: $soft, spill: 0.7, bg: $bg as "input" | "blur" | "color", color: "#1d2433" })]} />
    <div sx={{ flex: ["row", "center"], gap: 3 }}>
      <ChoicePicker bind:value={$bg} options={[{ value: "input", label: "Şehir" }, { value: "blur", label: "Bulanık oda" }, { value: "color", label: "Düz renk" }]} aria-label="Arka plan" />
      <Slider bind:value={$soft} min={0} max={1} step={0.01} aria-label="Kenar yumuşaklığı" format={(v: number) => `kenar %${Math.round(v * 100)}`} />
    </div>
  </div>
}
