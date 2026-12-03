import { AdjustSlider } from "march/photo"
import { Card, Toggle } from "march/ui"

// AdjustSliderLab: every AdjustSlider prop in one place, so you can see what each one changes and copy the line you need.
// AdjustSlider is the photo editor's slider: a Slider whose fill starts from a neutral point, with an optional painted
// track, a signed live value and a reset. Use it for any "more or less than normal" setting (exposure, warmth,
// contrast); for a plain 0 to N amount use Slider.
//
// Props shown below: value / bind:value, min, max, step, default, centered, label, unit, format, gradient (a preset and
// your own stops), disabled, readonly, onChange, onCommit, motion, labels, parts, class.
export function AdjustSliderLab() {
  // Reactive state. $ev and $warm are bound to sliders; the counters are filled by the callbacks so you can watch
  // the difference between onChange and onCommit.
  let $ev = 0.5
  let $warm = 0
  // onChange count: grows on every little move of the thumb (a cheap preview would run here).
  let $moves = 0
  // onCommit count: grows once per finished move (the full-resolution render would run here).
  let $commits = 0
  // The two switches below: $locked makes the sliders read-only / disabled, $still turns the animation off.
  let $locked = false
  let $still = false
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The switches. Toggle's bind:value writes its on/off state into the reactive variable. */}
    <div sx={{ flex: ["row", "wrap"], gap: 3 }}>
      <Toggle label="Kilitle" bind:value={$locked} />
      <Toggle label="Hareketsiz" bind:value={$still} />
    </div>
    <Card>
      <div sx={{ flex: "col", gap: 3 }}>
        {/* 1. A fully dressed exposure slider.
            - class: a hook for AdjustSliderLab.test.tsx, not styling.
            - bind:value: the two-way link to $ev. min / max / step={0.01}: the scale and its precision (two decimals).
            - default={0}: the neutral point; the fill starts from it, and Delete, a double-click or the reset button
              return to it. unit="EV" follows the number.
            - readonly={$locked}: the thumb can be seen and focused but not moved (the root gets "is-locked").
            - motion={!$still}: false turns the glide animations off, as reduced motion would.
            - labels={{ reset }}: your own text for the reset button's accessible name (here in Turkish).
            - onChange runs on every move, onCommit once when the move is finished. */}
        <AdjustSlider class="lab-ev" label="Pozlama" bind:value={$ev} min={-5} max={5} step={0.01} default={0} unit="EV"
          readonly={$locked} motion={!$still} labels={{ reset: "Pozlamayı sıfırla" }}
          onChange={() => { $moves++ }} onCommit={() => { $commits++ }} />
        {/* 2. A painted track. gradient="temperature" is a ready-made preset (cold blue to warm orange); the other
            presets are tint, hue, saturation and light. disabled={$locked} is stronger than readonly: the control is
            off for the keyboard and for assistive tools too. */}
        <AdjustSlider class="lab-warm" label="Sıcaklık" bind:value={$warm} gradient="temperature" disabled={$locked} motion={!$still} />
        {/* 3. Your own scale and look.
            - value (without bind:) sets a starting value and nothing is written back.
            - centered={false}: the fill starts from the left end, not from the neutral point.
            - gradient with an array: your own CSS colour stops, from the low end to the high end.
            - format: your own value text. It is shown AND spoken ("30 / 100").
            - parts={["label", "value"]}: only these parts are drawn, so the reset button is gone. */}
        <AdjustSlider class="lab-own" label="Gün ışığı" value={30} min={0} max={100} centered={false} gradient={["#1d3b6b", "#e98a5b", "#f7c873"]}
          format={(v: number) => `${v} / 100`} parts={["label", "value"]} />
        {/* 4. parts={false} removes every part (the head with the label and value, and the reset): only the bare track
            stays. The label is still the accessible name even though it is not drawn. */}
        <AdjustSlider class="lab-bare" label="Yalnız iz" value={-20} parts={false} />
        {/* The counters: "hareket" (moves) = onChange calls, "tam çizim" (full render) = onCommit calls. */}
        <small class="lab-count">hareket: {$moves} · tam çizim: {$commits}</small>
      </div>
    </Card>
  </div>
}
