import { GranularPad, densityAt, heightOf } from "march/studio"

// GranularPadLab: every GranularPad prop in one place, so you can see what each one changes and copy the line you need.
// GranularPad plays a sound as a cloud of tiny grains: an XY pad over the sound's waveform picks where grains are read
// (across) and how many there are (up, 1–80 per second); freeze holds the read head; knobs set grain size, pitch,
// stereo spread and scatter; a particle view draws every grain as it sounds.
//
// Props shown below: params / bind:params, onChange, buffer, particles, knobs, freeze, motion, context, labels,
// onPlay, onStop and class. Helpers: densityAt(y) and heightOf(density) convert pad height ↔ grains per second.
// Row: a layout helper for this page only; a small caption above each demonstration.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

export function GranularPadLab() {
  let $p = { position: 0.3, density: 18 }
  let $edits = 0
  let $log = "sessiz"
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="bind:params, onChange, context, labels">
      {/* bind:params keeps $p (GRANULAR_DEFAULTS fill the rest); onChange counts every change.
          context={() => null}: no audio context, so this pad stays silent (Play does nothing): handy in tests.
          labels: every text, and valueText for what a screen reader hears on the pad. */}
      <span class="lab-bind"><GranularPad bind:params={$p} onChange={() => $edits++} context={() => null}
        labels={{ title: "Doku", pad: "Tane pedi", padRole: "XY ped", freeze: "Tut", grainSize: "Boy", pitch: "Perde", spread: "Yayılım", cloud: "Dağınıklık",
          valueText: (pos: number, d: number) => `Konum yüzde ${Math.round(pos * 100)}, saniyede ${d} tane` }} /></span>
      <span class="lab-bind-state">{() => `konum ${Math.round($p.position * 100)} · yoğunluk ${$p.density} · ped yüksekliği ${heightOf($p.density).toFixed(2)} · ${$edits} değişiklik`}</span>
    </Row>
    <Row title="knobs false, freeze false, particles false, motion false, class">
      {/* Only the pad and Play: no knobs, no freeze switch, no particle canvas; motion={false} keeps it still.
          params (one way, no bind) sets where it starts: the top of the pad is densityAt(1) = 80 grains per second. */}
      <span class="lab-off"><GranularPad params={{ density: densityAt(1) }} knobs={false} freeze={false} particles={false} motion={false} class="my-grains" /></span>
    </Row>
    <Row title="onPlay, onStop (the default pad tone, march/audio's shared context)">
      {/* Without buffer it plays a pad tone made in code. onPlay / onStop report the grain engine starting and stopping. */}
      <span class="lab-events"><GranularPad onPlay={() => { $log = "çalıyor" }} onStop={() => { $log = "durdu" }} /></span>
      <span class="lab-events-state">{() => $log}</span>
    </Row>
  </div>
}
