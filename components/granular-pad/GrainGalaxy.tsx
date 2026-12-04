import { GranularPad } from "march/studio"

// GrainGalaxy: freeze a warm chord into a slowly sparkling galaxy of sound.
// With no `buffer`, GranularPad plays its own pad tone made in code (no file). Here it starts frozen an octave up,
// with long grains spread wide in stereo: press Play and every grain flies up the pad as a little star. Drag the pad
// to move through the sound (across) and to make the cloud thinner or denser (up).
// Use this pattern for a playful sound toy or an ambient "drone" button.
export function GrainGalaxy() {
  // bind:params keeps the whole parameter set; anything left out takes GRANULAR_DEFAULTS.
  // grainSize is in seconds, pitch in semitones, spread and cloud 0–1, density grains per second.
  let $grains = { grainSize: 0.3, pitch: 12, spread: 0.9, cloud: 0.4, density: 30, position: 0.5, freeze: true }
  return <div sx={{ flex: "col", gap: 3, p: 3 }} style={{ maxWidth: "30rem" }}>
    {/* labels.title names the region (and shows as its heading); freeze holds the read head where the puck is. */}
    <GranularPad bind:params={$grains} labels={{ title: "Ses galaksisi", freeze: "Zamanı dondur" }} />
    <span sx={{ text: "sm", color: "muted" }}>{() => ($grains.freeze ? "Zaman donuk: yıldızlar aynı yerden doğuyor." : "Zaman akıyor: okuma kafası ilerliyor.")}</span>
  </div>
}
