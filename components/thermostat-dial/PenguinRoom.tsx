// PenguinRoom: the smallest fun ThermostatDial. Pengu the penguin moved in with you and hates warm rooms: turn the dial
// and Pengu's face (and a little sentence) follow the target you pick, so a child can play with it like a toy.
//
// What it shows:
// - bind:value: the target needle writes back into $target; our own text reacts to it at once.
// - current: the room's temperature now, drawn as the second, shorter needle.
// - mode="cool" with modes={["cool", "off"]}: only the two modes a penguin cares about; the arc between the room and
//   the target glows blue while cooling.
// - Drag around the dial, press the arrow keys (Page Up / Down jump four steps) or the − / + buttons.
// - The needles spring to their values; with reduced motion they simply stand there (no setting needed).
// When to use it: any playful "set a number on a dial" moment: a fridge, an aquarium, a game's difficulty.
import { ThermostatDial, type ThermostatMode } from "march/home"

// Pengu's mood for a target temperature: the colder, the happier.
const mood = (c: number): string => (c <= 14 ? "🐧❄️ Pengu dans ediyor!" : c <= 18 ? "🐧 Pengu memnun." : c <= 23 ? "🐧💦 Pengu terlemeye başladı…" : "🐧🔥 Pengu buzdolabına taşınıyor!")

export function PenguinRoom() {
  // The target the dial controls and the mode switch; both are plain signals bound to the dial.
  let $target = 16
  let $mode = "cool" as ThermostatMode
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "20rem", alignItems: "center" }}>
    {/* labels: our own words; heating / cooling / holding are functions of the formatted target ("16,0°"). */}
    <ThermostatDial bind:value={$target} bind:mode={$mode} current={21} modes={["cool", "off"]} min={8} max={28} size={220}
      labels={{ label: "Pengu'nun odası", cool: "Serinlet", off: "Kapat", cooling: (t: string) => `${t} için serinletiyor`, holding: (t: string) => `${t}: tam Pengu ayarı` }} />
    {/* Our own reaction: a function child re-runs whenever $target or $mode changes. */}
    <p sx={{ text: "lg" }} aria-live="polite">{() => ($mode === "off" ? "🐧😴 Klima kapalı, Pengu uyuyor." : mood($target))}</p>
  </div>
}
