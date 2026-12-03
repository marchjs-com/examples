import { Knob } from "march/ui"

// MoodLamp: a night lamp you tune with two knobs.
// Turning "Sıcaklık" (warmth) moves the light from a cold blue to a warm orange; "Parlaklık" (brightness) goes from dim
// to bright. The lamp is a plain div whose style is computed from the knob values.
// Use this pattern when a control should give instant, visible feedback: the knob drives state, the state drives style.
export function MoodLamp() {
  // Reactive state: the knobs write these, and the lamp's inline style reads them, so it repaints as you turn.
  let $warmth = 60
  let $glow = 70
  // Maps warmth 0..100 onto a hue from 210 (blue) down to 30 (orange).
  const hue = () => 210 - ($warmth / 100) * 180
  return <div sx={{ flex: ["row", "wrap", "center"], gap: 6, p: 4 }}>
    {/* The lamp: a radial gradient plus a glowing box-shadow. Brightness raises the lightness of the gradient and the
        size and strength of the glow. */}
    <div style={{ width: "8rem", height: "8rem", borderRadius: "50%", background: `radial-gradient(circle at 40% 35%, hsl(${hue()} 95% ${55 + $glow / 5}%), hsl(${hue()} 80% ${20 + $glow / 4}%))`,
        boxShadow: `0 0 ${$glow / 1.5}px ${$glow / 5}px hsl(${hue()} 90% 60% / ${$glow / 120})` }} />
    <div sx={{ flex: "row", gap: 4 }}>
      {/* Warmth: drag="circular" lets you follow the cap around the knob, ticks={13} draws a mark per step of the scale,
          pointer="dot" gives a lamp-switch look. format turns the number into a word (cold, warm, hot). */}
      <Knob bind:value={$warmth} size="lg" drag="circular" ticks={13} pointer="dot" label="Sıcaklık" color="brand-orange"
        format={(v: number) => (v < 34 ? "soğuk" : v < 67 ? "ılık" : "sıcak")} />
      {/* Brightness: a plain large knob; format shows it as a percentage. */}
      <Knob bind:value={$glow} size="lg" label="Parlaklık" format={(v: number) => `%${v}`} />
    </div>
  </div>
}
