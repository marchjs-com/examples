import { Synth } from "march/studio"
import { PRESETS, normalizePatch, type PatchInput } from "march/studio/synth"
import { Button, Card, TextInput } from "march/ui"

// SoundLibrary: the sound browser of a music app. The preset picker lists the built-in sounds plus the user's own;
// "Kaydet" stores the current patch under a name (in localStorage, as plain JSON) and it shows up in the picker at
// once. Use this pattern whenever users design sounds you keep: the patch is JSON, so it fits a database, a URL or a
// file as easily as localStorage.
const KEY = "march-example-synth-sounds"
const load = (): Record<string, PatchInput> => { try { return JSON.parse(localStorage.getItem(KEY) ?? "{}") } catch { return {} } }

export function SoundLibrary() {
  let $mine = load()
  let $patch = normalizePatch({ ...PRESETS["Warm Pad"], name: "Warm Pad" })
  let $name = "Benim sesim"
  const save = () => {
    if (!$name.trim()) return
    $mine = { ...$mine, [$name.trim()]: { ...$patch, name: $name.trim() } }
    try { localStorage.setItem(KEY, JSON.stringify($mine)) } catch { /* private mode: kept for this visit */ }
  }
  return <Card sx={{ p: 4 }}>
    <div sx={{ flex: "col", gap: 3 }}>
      <div sx={{ flex: ["row", "center", "wrap"], gap: 2 }}>
        <TextInput aria-label="Ses adı" bind:value={$name} />
        <Button variant="primary" on:click={save}>Kaydet</Button>
        <span sx={{ text: "sm", color: "muted" }}>{() => `${Object.keys($mine).length} kendi sesin`}</span>
      </div>
      {/* presets: the picker's sounds by name; built-in names are translated, your own are shown as written. The
          panel is rebuilt when $mine changes, so a saved sound appears in the list.
          bind:patch: the sound being edited (it starts as "Warm Pad"), written back on every change.
          keys: a shorter keyboard, two octaves from C3. */}
      {() => <Synth bind:patch={$patch} presets={{ ...PRESETS, ...$mine }} keys={{ size: "sm", from: "C3", to: "C5" }} />}
    </div>
  </Card>
}
