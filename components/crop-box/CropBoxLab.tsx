import { CropBox, ImageView, type CropRect } from "march/photo"
import { Segmented, Toggle } from "march/ui"
import { rasterFrom, render } from "march/image"
import { rotate } from "march/image/ops/rotate"
import { samplePhoto } from "march/image/samples"

// CropBoxLab: every CropBox prop in one place, so you can see what each one changes and copy the line you need.
// CropBox puts a crop frame over any content (here an ImageView). Drag the frame, drag its handles, or press outside it
// to draw a new one. Use it whenever the user must choose a region of a picture: avatars, posts, print crops.
//
// Props shown below: content (children), value (bind:value) and aspect (bind:aspect), your own presets (aspects), shape,
// guide (grid), the auto-straighten source (source), the smallest side (minSize), the bar (controls), the spring
// (motion), events (onChange, onCommit), your own texts (labels), readonly, disabled, class and the accessible name.
// The photo is deliberately tilted by 5 degrees; the "Ufku düzle" (straighten the horizon) button fixes it.

// The tilted photo: render() runs the rotate op on a Raster, so the picture itself is crooked and there is a real horizon
// for the straighten button to find. It is built once, outside the component.
const PHOTO = render(rasterFrom(samplePhoto("city", 800)), [rotate(5, false)])
// Your own texts: every string the CropBox shows or speaks (the Turkish values are the UI text, so they stay as they are).
// cropper / frame / role / hint name the area and the frame; free / aspect label the presets; straighten / reset label the
// two buttons; the rest name the eight handles.
const LABELS = { cropper: "Kırpma masası", frame: "Çerçeve", role: "kırpma", hint: "Oklar taşır, Shift büyütür", free: "Serbest", aspect: "Oran", straighten: "Ufku düzle", reset: "Baştan",
  top: "Üst", bottom: "Alt", start: "Sol", end: "Sağ", topStart: "Sol üst", topEnd: "Sağ üst", bottomStart: "Sol alt", bottomEnd: "Sağ alt" }

export function CropBoxLab() {
  // Reactive state. $crop is the frame (x, y, w, h as 0–1 shares, angle in degrees); $aspect is the chosen
  // width / height (null = free). Both are bound to the CropBox below.
  let $crop: CropRect = { x: 0.1, y: 0.1, w: 0.8, h: 0.8, angle: 0 }
  let $aspect: number | null = null
  // The three controls in the toolbar above the frame.
  let $shape: "rect" | "circle" = "rect"
  let $grid: "thirds" | "golden" | "diagonal" | "none" = "thirds"
  let $locked = false
  // onChange count (every move of the frame) and onCommit count (once per finished move).
  let $changes = 0
  let $commits = 0
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* The controls. Segmented's bind:value writes the chosen option into the reactive variable, and the CropBox below
        reads it, so changing the shape or the guide takes effect at once. */}
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      <Segmented options={[{ value: "rect", label: "Dikdörtgen" }, { value: "circle", label: "Daire" }]} bind:value={$shape} aria-label="Biçim" />
      <Segmented options={[{ value: "thirds", label: "Üçte bir" }, { value: "golden", label: "Altın" }, { value: "diagonal", label: "Çapraz" }, { value: "none", label: "Yok" }]} bind:value={$grid} aria-label="Kılavuz" />
      <Toggle label="Kilitle" bind:value={$locked} />
    </div>
    {/* The crop frame, one line per prop:
        - bind:value / bind:aspect: two-way links to the frame and to the chosen aspect (the presets write it back).
        - aspects: your own presets ({ label, value: width / height, null = free }) instead of the built-in list. With a
          circle the presets hide, because a circle is always 1:1.
        - shape: "rect" or "circle". grid: the guide lines inside the frame.
        - source: the Raster the auto-straighten button reads to detect the horizon.
        - minSize: the frame cannot get smaller than 15 % of the picture.
        - controls: which parts of the bar to show (here the presets, the straighten button and the reset).
        - motion: the frame springs into place on release.
        - onChange runs on every move, onCommit once when a move is finished.
        - labels: your own texts. readonly: the frame cannot be moved (the buttons turn off too). disabled={false} is
          the default, written out so you see it. class: the hook the tests use. aria-label names the crop area. */}
    <CropBox
      bind:value={$crop}
      bind:aspect={$aspect}
      aspects={[{ label: "Serbest", value: null }, { label: "Kare", value: 1 }, { label: "Sinema", value: 2.39 }]}
      shape={$shape}
      grid={$grid}
      source={PHOTO}
      minSize={0.15}
      controls={["aspects", "straighten", "reset"]}
      motion
      onChange={() => $changes++}
      onCommit={() => $commits++}
      labels={LABELS}
      readonly={$locked}
      disabled={false}
      class="lab-crop"
      aria-label="Şehir kırpma"
    >
      {/* The content under the frame. compare="off" turns off hold-to-compare, which has no meaning while cropping. */}
      <ImageView src={PHOTO} compare="off" alt="Eğik şehir" />
    </CropBox>
    {/* The readout: "açı" = angle (changes after straightening), "oran" = aspect ("serbest" = free), "bitti" = number of
        finished moves (onCommit). */}
    <span sx={{ text: "sm" }}>açı: {$crop.angle.toFixed(1)}° · oran: {$aspect === null ? "serbest" : $aspect} · bitti: {$commits}</span>
  </div>
}
