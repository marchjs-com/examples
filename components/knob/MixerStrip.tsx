import { Knob, Button, Card } from "march/ui"

// MixerStrip: one channel of a mixing desk, built from knobs.
// A large gain knob, a three-band EQ (bass, mid, treble, plus or minus 12 dB from the middle) and a pan knob that runs
// from left to right. A double click on a knob resets that knob; "Sıfırla" (reset) puts all of them back at once.
// Use this pattern when several related values share one scale and should read like hardware controls.
// db formats a number as decibels with an explicit plus sign for boosts; pan turns -1..1 into "L40", "C" or "R25".
const db = (v: number) => `${v > 0 ? "+" : ""}${v} dB`
const pan = (v: number) => (Math.abs(v) < 0.005 ? "C" : v < 0 ? `L${Math.round(-v * 100)}` : `R${Math.round(v * 100)}`)

export function MixerStrip() {
  // Reactive state: one `$` variable per knob. The EQ bands start away from zero so the arcs are visible at once.
  let $gain = 0
  let $low = 3
  let $mid = -2
  let $high = 4.5
  let $pan = 0
  // Reset: assigning the `$` variables is all it takes; every bound knob glides back to the middle.
  const reset = () => { $gain = 0; $low = 0; $mid = 0; $high = 0; $pan = 0 }
  return <Card title="Vokal · kanal 3">
    <div sx={{ flex: ["col", "center"], gap: 4 }}>
      {/* Gain: a bipolar knob (the arc grows from 0 dB) with a larger cap. default={0} is where a double click returns it;
          step={0.5} makes keys and the wheel move half a dB. m:color tints it with a theme color. */}
      <Knob bind:value={$gain} min={-24} max={12} step={0.5} default={0} bipolar size="lg" label="Kazanç" format={db} m:color="brand-orange" />
      {/* The three EQ bands: identical small bipolar knobs, only the label and the color differ. With no default the
          double click resets to the middle of the range, 0 dB. */}
      <div sx={{ flex: "row", gap: 3 }}>
        <Knob bind:value={$low} min={-12} max={12} step={0.5} bipolar size="sm" label="Bas" format={db} m:color="brand-blue" />
        <Knob bind:value={$mid} min={-12} max={12} step={0.5} bipolar size="sm" label="Orta" format={db} m:color="brand-green" />
        <Knob bind:value={$high} min={-12} max={12} step={0.5} bipolar size="sm" label="Tiz" format={db} m:color="brand-purple" />
      </div>
      {/* Pan: sweep={180} gives a half-turn dial. format prints the short "L40 / C / R25" text; valueText is the longer
          sentence a screen reader hears ("sol yüzde 40": left 40 percent). */}
      <Knob bind:value={$pan} min={-1} max={1} step={0.05} bipolar sweep={180} label="Pan" format={pan} valueText={(v: number) => (v === 0 ? "orta" : v < 0 ? `sol yüzde ${Math.round(-v * 100)}` : `sağ yüzde ${Math.round(v * 100)}`)} />
      {/* A quiet ghost button: resetting is a secondary action next to the knobs. */}
      <Button size="sm" variant="ghost" on:click={reset}>Sıfırla</Button>
    </div>
  </Card>
}
