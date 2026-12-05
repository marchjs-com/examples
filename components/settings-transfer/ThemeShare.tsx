// ThemeShare: the smallest useful SettingsTransfer — share your chat bubble colours with a friend. Export downloads
// them as a JSON file; paste a friend's JSON (or drop their file) to see what would change, and apply the parts you like.
//
// What it shows:
// - `value` is the current settings object: Export writes it, an import is compared with it.
// - An import is checked first: not JSON, unknown keys or a value of the wrong type (a number where a colour name was)
//   are listed and skipped. Then every differing key gets a row: old → new and a checkbox.
// - `onApply(next, changes)` gets the new settings with only the ticked changes applied: we just keep them.
// - The bubbles below follow the settings, so applying is visible at once.
// When to use it: any settings people want to move between devices or share (themes, layouts, presets).
import { SettingsTransfer } from "march/settings"

export function ThemeShare() {
  // Our bubble theme: token names, so it fits every theme of the app.
  let $theme: Record<string, unknown> = { mine: "brand-blue", theirs: "brand-orange", rounded: true }
  // A friend's theme to paste (shown so you can copy it into the box).
  const sample = JSON.stringify({ mine: "brand-purple", theirs: "brand-green", rounded: false })
  const bubble = (color: unknown, end: boolean) => ({ alignSelf: end ? "flex-end" : "flex-start", padding: "6px 12px", color: "var(--m-surface)",
    background: `var(--m-${String(color)})`, borderRadius: $theme.rounded ? "16px" : "4px" })
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "34rem" }}>
    {/* The preview: two bubbles in the current colours. */}
    <div sx={{ flex: "col", gap: 1, p: 2 }} style={{ borderRadius: "12px", background: "var(--m-surface-2)" }}>
      <span style={() => bubble($theme.theirs, false)}>Yeni temayı denedin mi?</span>
      <span style={() => bubble($theme.mine, true)}>Şimdi deniyorum 🎨</span>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{`Bir arkadaşın teması (kopyalayıp aşağıya yapıştır): ${sample}`}</p>
    {/* fileName: the downloaded file's name. onApply: keep the new settings. */}
    <SettingsTransfer value={() => $theme} fileName="balon-temam.json" onApply={(next: Record<string, unknown>) => { $theme = next }} />
  </div>
}
