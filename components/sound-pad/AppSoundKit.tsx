import { SoundPad } from "march/studio"
import type { OneShotName, OneShotOptions } from "march/studio/sounds"
import { CodeView, Card } from "march/ui"

// AppSoundKit: a product designer tunes the notification sounds of an app and hands them to the developers.
// The pads are the app's events (success, notify, error, the switch toggle and a click). The knob settings of every
// sound are kept in $params (bind:params) and shown as JSON, ready to paste into code that plays them with
// oneShot(ctx, name, options) from march/studio/sounds. onExport replaces the browser download: the WAV files are
// collected in a list (an app would upload them to its asset store).
// Use this pattern for a settings or design-system page where sounds are chosen, tuned and exported.
export function AppSoundKit() {
  let $sound: OneShotName = "notify"
  // Start from a softer, lower notify so the JSON is not empty.
  let $params: Partial<Record<OneShotName, OneShotOptions>> = { notify: { pitch: 660, brightness: 0.35, volume: 0.6 } }
  let $files: { name: string; size: number }[] = []
  return <Card sx={{ p: 4 }}>
    <div sx={{ flex: "col", gap: 3 }}>
      {/* sampleRate={22050}: smaller files, plenty for short UI sounds. */}
      <SoundPad bind:value={$sound} bind:params={$params} sounds={["success", "notify", "error", "toggle", "click"]} sampleRate={22050}
        labels={{ title: "Uygulama sesleri", download: "WAV dışa aktar", saved: (file) => `${file} listeye eklendi` }}
        onExport={(wav, name) => { $files = [...$files.filter((f) => f.name !== name), { name, size: wav.size }] }} />
      <CodeView code={() => `// ${$sound} seçili\nconst SOUNDS = ${JSON.stringify($params, null, 2)}`} lang="ts" label="Ses ayarları" copyLabel="Kopyala" />
      <span sx={{ text: "sm", color: "muted" }}>
        {() => ($files.length ? $files.map((f) => `${f.name} (${(f.size / 1024).toFixed(1)} KB)`).join(" · ") : "Henüz dışa aktarılan dosya yok.")}
      </span>
    </div>
  </Card>
}
