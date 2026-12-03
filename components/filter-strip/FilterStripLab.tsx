import { FilterStrip, type Look } from "march/photo"
import { Segmented, Toggle } from "march/ui"
import { rasterFrom } from "march/image"
import { LOOKS } from "march/image/looks"
import { samplePhoto } from "march/image/samples"

// FilterStripLab: every FilterStrip prop in one place, so you can see what each one changes and copy the line you need.
// FilterStrip shows live thumbnails of YOUR photo, each run through one look (filter). Hover or focus previews a look,
// a click or Enter picks it, and a slider sets how strongly it is applied. Use it for any "choose a filter" step.
//
// Props shown below: the looks, the source photo, the value (bind:value) and the strength (bind:strength), events
// (onChange, onStrength, onPreview), the thumbnail size, the layout, the strength slider, the "original" item, motion,
// your own texts (labels), readonly, disabled and class.

// The photo the thumbnails are made from: a Raster (the pixel data march/image works on), decoded once.
const PHOTO = rasterFrom(samplePhoto("portrait", 400))
// Your own short list of looks: the built-in LOOKS filtered down to five ids.
const MINE = LOOKS.filter((l) => ["warm", "cool", "noir", "vintage", "drama"].includes(l.id))
// Your own texts: list names the strip for screen readers, original is the "no filter" item, strength names the slider,
// and looks renames single looks by id ("noir" is shown as "Siyah beyaz" = black and white).
const LABELS = { list: "Stiller", original: "Hiçbiri", strength: "Yoğunluk", looks: { noir: "Siyah beyaz" } }

export function FilterStripLab() {
  // Reactive state. $look is the picked look's id (null = the original), $amount the strength in percent.
  let $look: string | null = "warm"
  let $amount = 100
  // How the thumbnails are laid out: one scrolling row ("strip") or wrapping rows ("grid").
  let $layout: "strip" | "grid" = "strip"
  let $locked = false
  // The look under the pointer ("yok" = none), and two counters: picks (onChange) and strength moves (onStrength).
  let $hover = "yok"
  let $picks = 0
  let $moves = 0
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* The controls: the layout switch and the lock. */}
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      <Segmented options={[{ value: "strip", label: "Şerit" }, { value: "grid", label: "Izgara" }]} bind:value={$layout} aria-label="Dizilim" />
      <Toggle label="Kilitle" bind:value={$locked} />
    </div>
    {/* The strip, one line per prop:
        - looks: the looks offered. source: the photo the thumbnails show (without it each look is a colour swatch).
        - bind:value / bind:strength: two-way links to the pick and to the strength slider.
        - onChange: a pick was made. onStrength: the slider moved. onPreview: called with the look under the pointer or
          focus, and with null when it leaves; this is where an editor would show the look live.
        - thumbSize: thumbnail size in px. layout: "strip" or "grid".
        - slider: show the strength slider. original: show the "no filter" item first.
        - motion: the selection ring glides and the thumbnails fade in.
        - labels: your own texts. readonly: the pick cannot change. disabled={false} is the default, written out.
        - class: the hook the tests use. */}
    <FilterStrip
      looks={MINE}
      source={PHOTO}
      bind:value={$look}
      bind:strength={$amount}
      onChange={() => $picks++}
      onStrength={() => $moves++}
      onPreview={(l: Look | null) => $hover = l ? l.label : "yok"}
      thumbSize={80}
      layout={$layout}
      slider
      original
      motion
      labels={LABELS}
      readonly={$locked}
      disabled={false}
      class="lab-strip"
    />
    {/* The readout: "seçili" = picked, "güç" = strength, "üstünde" = under the pointer, "seçim" = number of picks. */}
    <span sx={{ text: "sm" }}>seçili: {$look ?? "hiçbiri"} · güç: {$amount} · üstünde: {$hover} · seçim: {$picks}</span>
  </div>
}
