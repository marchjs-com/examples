// CloudBackup: a real "restore from backup" screen. The app's settings are compared with a backup kept on the server,
// key by key, and the person picks what to bring back.
//
// What it shows:
// - `source` hands an import over from the app (here: a backup "downloaded" from the server) instead of a file or a
//   paste. It is compared each time it changes.
// - `wrap` / `unwrap`: our files are { app, version, savedAt, settings }; wrap builds that shape on Export and unwrap
//   takes the settings back out on import, so old and new files read the same way.
// - `schema` says which keys exist and their types; a function checks a value itself (the volume must be 0–100).
// - `keyLabel` and `format` make the rows readable ("Ses düzeyi: 80 → 35 %" instead of "volume: 80 → 35").
// - `onApply` returns a promise: the Apply button is busy while it runs, then "3 settings applied" (or its error).
// When to use it: restoring settings from a backup, a second device, or an admin's recommended defaults.
import { Button } from "march/ui"
import { SettingsTransfer, type SettingsSchema } from "march/settings"

const NAMES: Record<string, string> = { language: "Dil", volume: "Ses düzeyi", autoplay: "Otomatik oynat", quality: "Görüntü kalitesi", subtitles: "Altyazı" }
const SCHEMA: SettingsSchema = {
  language: "string", autoplay: "boolean", quality: "string", subtitles: "boolean",
  volume: (v: unknown) => typeof v === "number" && v >= 0 && v <= 100,
}
// What the server sends back: the wrapped shape of an older export.
const BACKUP = { app: "dizi-izle", version: 2, savedAt: "2026-11-30", settings: { language: "en", volume: 35, autoplay: false, quality: "1080p", subtitles: true } }

// wrap: the shape our files have; unwrap: the settings inside one (an old unwrapped file is read as it is).
const wrap = (values: Record<string, unknown>) => ({ app: "dizi-izle", version: 2, savedAt: "2026-12-05", settings: values })
const unwrap = (data: unknown) => (data && typeof data === "object" && "settings" in data ? (data as { settings: unknown }).settings : data)
// format: how a value reads in the comparison.
const format = (k: string, v: unknown) => (k === "volume" ? `${v} %` : typeof v === "boolean" ? (v ? "Açık" : "Kapalı") : String(v))

export function CloudBackup() {
  let $settings: Record<string, unknown> = { language: "tr", volume: 80, autoplay: true, quality: "720p" }
  let $backup: unknown = null
  let $status = ""
  const backup = () => $backup as Record<string, unknown> | null
  // A pretend server save: 500 ms.
  const apply = (next: Record<string, unknown>) => new Promise<void>((ok) => setTimeout(() => { $settings = next; $status = "Yedekten geri yüklendi"; ok() }, 500))
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "40rem" }}>
    <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
      {/* The app fetches the backup (here: a constant) and hands it over as `source`. */}
      <Button size="sm" variant="secondary" on:click={() => { $backup = { ...BACKUP } }}>Buluttaki yedeği karşılaştır</Button>
      <span sx={{ text: "sm", color: "muted" }}>{() => $status || `Son yedek: ${BACKUP.savedAt}`}</span>
    </div>
    <SettingsTransfer value={() => $settings} source={backup}
      fileName="dizi-izle-ayarlar.json" schema={SCHEMA}
      wrap={wrap} unwrap={unwrap} keyLabel={(k: string) => NAMES[k] ?? k} format={format}
      onApply={apply} />
  </div>
}
