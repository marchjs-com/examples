// NightLight: the smallest fun WakeLockToggle — a phone night light for a child's room. Pick a colour, press the
// sun button, and the screen stays on (it does not dim and lock) while the page is open.
//
// What it shows:
// - variant="button": an icon button that stays pressed (aria-pressed) while the screen is kept on; it glows softly
//   while the lock is held.
// - bind:value: the wanted state is ours ($awake), so the lamp's own look follows it.
// - labels.label: the button's accessible name and tooltip.
// - Where the browser has no screen wake lock (older Firefox and Safari) the button is disabled and the line under it
//   says why; nothing throws.
// When to use it: any page people look at without touching: a night light, a clock, a timer, a music stand.
import { WakeLockToggle } from "march/device"
import { Segmented } from "march/ui"

const COLOURS: Record<string, string> = { moon: "#ffe9a8", sea: "#9fd8ff", candy: "#ffb3d9" }

export function NightLight() {
  let $awake = false
  let $colour = "moon"
  return <div sx={{ flex: "col", gap: 3 }} style={{ alignItems: "center", maxWidth: "22rem" }}>
    {/* The lamp: a soft circle; brighter while the screen is kept on. Pure decoration, so aria-hidden. */}
    <div aria-hidden="true" style={() => ({
      width: "10rem", height: "10rem", borderRadius: "50%", display: "grid", placeItems: "center", fontSize: "3.5rem",
      background: COLOURS[$colour], opacity: $awake ? "1" : "0.45",
      boxShadow: $awake ? `0 0 60px 20px ${COLOURS[$colour]}` : "none", transition: "opacity .4s, box-shadow .4s",
    })}>{() => ($colour === "moon" ? "🌙" : $colour === "sea" ? "🐳" : "🍭")}</div>
    <Segmented aria-label="Işık rengi" bind:value={$colour}
      options={[{ value: "moon", label: "Ay" }, { value: "sea", label: "Deniz" }, { value: "candy", label: "Şeker" }]} />
    {/* The control: a pressed-state icon button. Its hint line explains when the browser cannot do it. */}
    <WakeLockToggle variant="button" bind:value={$awake} labels={{ label: "Gece lambasını açık tut" }} />
    <p sx={{ text: "sm", color: "muted" }}>{() => ($awake ? "İyi uykular… ekran kapanmayacak." : "Güneşe basınca ekran açık kalır.")}</p>
  </div>
}
