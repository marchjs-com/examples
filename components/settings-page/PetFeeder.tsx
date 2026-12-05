// PetFeeder: the smallest useful SettingsPage — the settings of a smart pet feeder, drawn from a plain list of sections
// and rows. No form code: each row says what kind of control it needs and what its default is.
//
// What it shows:
// - `sections` is data: { id, title, icon, rows }. A row is { key, label, description?, kind?, options?, default }.
//   The kind picks the built-in control: "toggle" (a switch; also the default for a boolean default), "choice"
//   (segmented buttons for a few options), "number", "select", "text".
// - `bind:value` holds every setting in one object, keyed by the rows' keys. A key that is not in the object shows
//   its row's default, so you can start from {}.
// - Each row whose value differs from its default gets a small ↺ reset button (FieldReset) on its own.
// - The search above filters rows across sections and marks the words; the nav on the side follows the scroll.
// When to use it: any device, app or profile settings screen; give it data, not markup.
import { SettingsPage, type SettingsSection } from "march/settings"

// typed as SettingsSection[] so each row's `kind` keeps its literal type ("toggle", "choice"…)
const SECTIONS: SettingsSection[] = [
  { id: "food", title: "Mama", icon: "lucide:bone", rows: [
    { key: "portion", label: "Öğün başına porsiyon", kind: "number", min: 10, max: 120, step: 5, unit: "g", default: 40 },
    { key: "meals", label: "Günde kaç öğün", kind: "choice", options: [{ value: 2, label: "2" }, { value: 3, label: "3" }, { value: 4, label: "4" }], default: 3 },
    { key: "slowMode", label: "Yavaş besleme", description: "Mamayı 30 saniyede azar azar verir", default: false, keywords: "hızlı yiyor kusma" },
  ] },
  { id: "sound", title: "Ses", icon: "lucide:volume-2", rows: [
    { key: "callSound", label: "Yemek çağrısı", kind: "select", options: [{ value: "bell", label: "Zil" }, { value: "voice", label: "Kayıtlı sesim" }, { value: "none", label: "Sessiz" }], default: "bell" },
    { key: "nightQuiet", label: "Gece sessiz", description: "22:00 ile 07:00 arası ses çıkarmaz", default: true },
  ] },
  { id: "pet", title: "Dostum", icon: "lucide:paw-print", rows: [
    { key: "petName", label: "Adı", placeholder: "Pamuk", default: "" },
  ] },
]

export function PetFeeder() {
  // All settings in one object; it starts empty, so every row shows its default.
  let $settings: Record<string, unknown> = {}
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* height gives the page its own scroll area, so the nav can follow it inside this example. */}
    <SettingsPage sections={SECTIONS} bind:value={$settings} height="22rem" />
    <p sx={{ text: "sm", color: "muted" }}>{() => `Değerler: ${JSON.stringify($settings)}`}</p>
  </div>
}
