import { AmbientMixer, type AmbientMix } from "march/studio"

// RainyWindow: a window on a rainy evening that gets darker and wetter as you turn the rain up.
// AmbientMixer plays synthesized sounds (march/studio/sounds: no files, no recordings) and keeps the whole mix as JSON
// in $mix (bind:mix). This example reads the same JSON to paint the window: the rain's volume sets how many drops run
// down the glass, the fire's volume warms the light. Two presets of our own replace the built-in ones.
// Use this pattern when the mix should drive something else on the page (a scene, a theme, a saved profile).
export function RainyWindow() {
  // Start with the rain on, so pressing Play is the only step to hear something.
  let $mix: AmbientMix = { master: 0.8, layers: { rain: { on: true, volume: 0.6 } } }
  const level = (k: "rain" | "fire") => ($mix.layers[k]?.on ? $mix.layers[k]!.volume : 0)
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    {/* The window: a gradient sky warmed by the fire, with drops whose count follows the rain. */}
    <div style={() => ({ height: "120px", borderRadius: "14px", position: "relative", overflow: "hidden",
      background: `linear-gradient(180deg, #1e293b, rgb(${60 + level("fire") * 150}, ${50 + level("fire") * 60}, 70))` })}>
      {() => Array.from({ length: Math.round(level("rain") * 40) }, (_, i) =>
        <span style={{ position: "absolute", left: `${(i * 37) % 100}%`, top: `${(i * 53) % 90}%`, width: "2px", height: "12px", borderRadius: "2px", background: "#93c5fd", opacity: "0.7" }} />)}
    </div>
    {/* kinds: only the tiles that fit an evening at the window, in this order.
        presets: our own named mixes (each one is the same JSON as $mix). The sleep timer fades out over 2 minutes. */}
    <AmbientMixer bind:mix={$mix} kinds={["rain", "fire", "night", "cafe"]} fade={120}
      presets={{
        storm: { label: "Fırtınalı gece", mix: { master: 0.9, layers: { rain: { on: true, volume: 0.9 }, night: { on: true, volume: 0.3 } } } },
        cozy: { label: "Şömine başında", mix: { master: 0.7, layers: { rain: { on: true, volume: 0.3 }, fire: { on: true, volume: 0.7 } } } },
      }}
      labels={{ title: "Yağmurlu pencere" }} />
  </div>
}
