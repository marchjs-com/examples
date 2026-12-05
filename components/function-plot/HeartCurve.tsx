// HeartCurve: the smallest fun FunctionPlot — one formula that draws a heart, and a parameter you can play. Press the
// play button next to "a" and the wave inside the heart sweeps from a loose scribble to a tight, filled heart.
//
// What it shows:
// - `functions` takes plain strings or { expr, label, color } objects; here one formula with its own name and colour.
// - Any letter other than x becomes a parameter with a Slider. `params` sets its range, step and starting value, so
//   "a" runs 1…20 instead of the default −5…5. The play button sweeps it on the motion clock and the curve morphs.
// - `domain` is the visible x range: the heart lives between −1.8 and 1.8, so we zoom straight onto it.
// - `range` pins the y axis, so the heart keeps its shape while "a" plays (an "auto" range would refit every frame).
// - `controls={false}` hides the zoom buttons: there is nothing to explore here, only something to watch.
// - Motion: reduced motion (the OS setting) makes the curve jump instead of morph; motion="none" does the same here.
// When to use it: a fun "maths can be pretty" corner on a lesson page, a valentine card, a loading-screen toy.
import { FunctionPlot } from "march/calc"

export function HeartCurve() {
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "36rem" }}>
    <p sx={{ text: "sm", color: "muted" }}>"a" yanındaki oynat düğmesine bas: dalga sıklaşır, kalp dolar.</p>
    {/* The heart: |x|^(2/3) written as cbrt(x^2) (a fractional power of a negative number is not a real number), plus
        a sine wave that a squeezes and sqrt(3.3 - x^2) keeps inside the outline. Implicit multiplication ("0.9 sqrt…",
        "a pi x") reads like the formula on paper. */}
    <FunctionPlot
      functions={[{ expr: "cbrt(x^2) + 0.9 sqrt(3.3 - x^2) sin(a pi x)", label: "Kalp", color: "brand-pink" }]}
      params={[{ name: "a", min: 1, max: 20, step: 0.5, value: 4, label: "a" }]}
      domain={[-1.8, 1.8]} range={[-1.6, 2.4]} samples={600} controls={false} height={300}
      labels={{ title: "Kalp eğrisi", play: (name: string) => `${name} oynat`, stop: (name: string) => `${name} durdur` }} />
  </div>
}
