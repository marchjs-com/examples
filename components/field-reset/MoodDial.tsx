// MoodDial: the smallest useful FieldReset — a mood slider whose little ↺ button brings it back to "fine".
//
// What it shows:
// - FieldReset sits beside any field and shares its value with `bind:value`: the slider and the button both read and
//   write $mood, so neither needs to know about the other.
// - `defaultValue` is what "reset" means. The button is only visible while $mood differs from it; at the default it
//   keeps its room (so the row does not jump) but is hidden from the mouse, the keyboard and screen readers.
// - `format` writes the default for the tip: hover the button and it says "Reset to: 😐 fine" (in Turkish here).
// - A press turns the icon once (the motion engine; reduced motion skips the turn) and moves the focus back to the
//   slider beside it, because the button disappears.
// When to use it: one field with an obvious default that people play with (volume, zoom, a filter, a mood).
import { Slider } from "march/ui"
import { FieldReset } from "march/settings"

const FACES = ["😫", "🙁", "😐", "🙂", "🤩"]
const WORDS = ["berbat", "idare eder", "iyi", "güzel", "harika"]

export function MoodDial() {
  // One signal for the mood: 0 … 4, 2 is "fine".
  let $mood = 2
  const say = (x: unknown) => `${FACES[Number(x)]} ${WORDS[Number(x)]}`
  return <div sx={{ flex: "col", gap: 2, p: 3 }} style={{ maxWidth: "22rem", borderRadius: "12px", background: "var(--m-surface-2)" }}>
    {/* The face follows the value; big and centred so the change is felt. */}
    <span style={{ fontSize: "3.5rem", textAlign: "center" }} aria-hidden="true">{() => FACES[$mood]}</span>
    <div sx={{ flex: "row", gap: 1 }} style={{ alignItems: "center" }}>
      {/* The field. aria-label names it, because there is no visible label here. */}
      <Slider aria-label="Bugünkü ruh hâlin" min={0} max={4} step={1} bind:value={$mood} />
      {/* The reset button: bind:value shares $mood, defaultValue is "fine" (2), label names the field for screen
          readers, format turns the default into the tip's text. */}
      <FieldReset bind:value={$mood} defaultValue={2} label="Ruh hâli" format={say} />
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Şu an: ${say($mood)}`}</p>
  </div>
}
