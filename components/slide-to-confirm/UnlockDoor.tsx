// UnlockDoor: the smallest fun SlideToConfirm — a smart-home door you open by sliding. Slide the thumb to the end and
// the door "opens"; let go early and the thumb springs back.
//
// What it shows:
// - labels.label is the text on the track and the thumb's accessible name ("Slide to unlock").
// - icon replaces the thumb's arrow; tone colours the thumb, its trail and the done state.
// - resetAfter slides the thumb back to the start a while after success, so the door can be opened again.
// - Keyboard: focus the thumb, press End (or the arrows), then Enter. Screen readers also get a one-step button.
// When to use it: an action people do on purpose and often (unlock, start, accept a call), where a slip of the finger
// must not trigger it.
import { SlideToConfirm } from "march/confirm"

export function UnlockDoor() {
  // Open or locked: the emoji and the line follow it.
  let $open = false
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "22rem", alignItems: "center", padding: "16px" }}>
    <span aria-hidden="true" style={{ fontSize: "3rem" }}>{() => ($open ? "🚪✨" : "🔒")}</span>
    <p sx={{ text: "sm", color: "muted" }}>{() => ($open ? "Kapı açık, 5 saniye sonra kilitlenir" : "Ön kapı kilitli")}</p>
    {/* onConfirm opens the door and locks it again after 5 s; resetAfter brings the thumb back at the same time. */}
    <SlideToConfirm tone="success" icon="lucide:key-round" resetAfter={5000}
      labels={{ label: "Kilidi açmak için kaydır", done: "Açıldı" }}
      onConfirm={() => { $open = true; setTimeout(() => { $open = false }, 5000) }} />
  </div>
}
