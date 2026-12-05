// SecretCombo: a playful ShortcutRecorder — pick your own "secret" key combination, then press it anywhere on the page
// to make the rocket take off.
//
// What it shows:
// - ShortcutRecorder's value is the same normalized string the hotkey manager reads ("ctrl+alt+r"), so it goes straight
//   into hotkeys.bind(). When the value changes, the effect below binds the new combination (and the old binding is
//   removed with the effect's cleanup).
// - Focus the field and press keys: the held modifiers show while you press; Escape cancels, Backspace clears.
// When to use it: any app that lets people choose their own keys (games, editors, accessibility settings).
import { ShortcutRecorder } from "march/entry"
import { hotkeys } from "march/managers/hotkey"
import { effect, onCleanup } from "march"

export function SecretCombo() {
  let $combo = "ctrl+alt+r"
  let $launches = 0
  // Bind whatever combination is recorded; re-run (and unbind the old one) whenever it changes.
  effect(() => {
    const keys = $combo
    if (!keys) return
    const off = hotkeys.bind(keys, () => { $launches++ }, { description: "Roketi fırlat" })
    onCleanup(off)
  })
  return <div sx={{ flex: "col", gap: 3, p: 4 }} style={{ maxWidth: "22rem", borderRadius: "16px", background: "var(--m-surface-2)" }}>
    <div style={{ fontSize: "3rem", textAlign: "center" }}>{() => ($launches % 2 ? "🚀✨" : "🚀")}</div>
    {/* The recorder. labels.label names the field for screen readers; the rest are the defaults: a letter needs Ctrl or
        Alt, and conflicts with other registered shortcuts would show as a warning under it. */}
    <ShortcutRecorder bind:value={$combo} labels={{ label: "Gizli kombinasyon" }} />
    <p sx={{ text: "sm", color: "muted" }}>{() => ($combo ? `Sayfada herhangi bir yerde basın · fırlatma: ${$launches}` : "Önce bir kombinasyon kaydedin")}</p>
  </div>
}
