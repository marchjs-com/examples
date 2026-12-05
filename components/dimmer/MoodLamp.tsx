// MoodLamp: the smallest fun Dimmer — a bedside lamp whose mood changes with the brightness. Slide the pill up for
// "party", down for "sleepy"; a press turns the lamp off and the emoji falls asleep.
//
// What it shows:
// - bind:value and bind:on: the brightness (0–100) and the on / off state come back into our own signals, so the
//   rest of the page (the emoji and the sentence) reacts to them.
// - label and room: the two lines under the pill; screen readers hear the label as the slider's name.
// - warmthControl: a second slider (warm → cool white) under the pill; bind:warmth gives us its value too, and the
//   pill's glow follows it.
// When to use it: any single light, a toy "mood" switch, a reading lamp in a demo.
import { Dimmer } from "march/home"

// The emoji for a brightness: a plain function of the two signals, so it re-runs whenever they change.
const mood = (on: boolean, level: number): string => (!on ? "😴" : level < 30 ? "🥱" : level < 70 ? "🙂" : "🥳")

export function MoodLamp() {
  let $level = 55
  let $on = true
  let $warmth = 20
  return <div sx={{ flex: ["row", "wrap"], gap: 4 }} style={{ alignItems: "center" }}>
    {/* The Dimmer itself. Keyboard: the arrow keys change the level by 5 (the default step), Enter or Space turn the
        lamp on and off, Home / End jump to off / full. A drag up or down sets the level, a tap toggles.
        The fill glides to a new level; with reduced motion it jumps (motion={false} does the same). */}
    <Dimmer bind:value={$level} bind:on={$on} bind:warmth={$warmth} warmthControl label="Ruh hali lambası" room="Yatak odası" />
    {/* Our own reaction: a big emoji and a sentence. aria-live="polite" lets a screen reader hear the new mood;
        the emoji itself is decoration (aria-hidden). */}
    <div sx={{ flex: "col", gap: 1 }}>
      <span style={{ fontSize: "4rem" }} aria-hidden="true">{() => mood($on, $level)}</span>
      <p aria-live="polite">{() => ($on ? `Parlaklık %${$level}, ${$warmth < 34 ? "sıcak" : $warmth > 66 ? "soğuk" : "nötr"} ışık` : "Lamba uyuyor")}</p>
    </div>
  </div>
}
