import { AmbientMixer, MIX_PRESETS, type AmbientMix } from "march/studio"
import { Card } from "march/ui"

// FocusTimer: the "focus mode" of a study or productivity app: background sound plus a work session that ends itself.
// The tiles are the ones that help concentration (café murmur, rain, pink noise and binaural focus beats); the sleep
// timer becomes a pomodoro: 25 or 50 minutes, fading out over the last 30 seconds, and onTimerEnd announces the break.
// The built-in "focus" preset (MIX_PRESETS) is kept next to one of our own. The mix is saved in localStorage, so the
// app opens with the user's last mix.
// Use this pattern for a focus, meditation or sleep feature where sound should stop by itself.
const KEY = "focus-mix"
const saved = (): AmbientMix | undefined => { try { return JSON.parse(localStorage.getItem(KEY) ?? "null") ?? undefined } catch { return undefined } }

export function FocusTimer() {
  let $mix: AmbientMix = saved() ?? MIX_PRESETS["focus"]!.mix
  let $status = "Bir oturum seçin: ses biter bitmez mola başlar."
  return <Card sx={{ p: 4 }}>
    <div sx={{ flex: "col", gap: 3 }}>
      {/* onChange gets every new mix (a tile, a slider, a preset): store it. binaural: the beat between the two ears
          (headphones); "beta" (20 Hz) is the one tied to alert attention. labels.minutes writes each timer choice. */}
      <AmbientMixer bind:mix={$mix} onChange={(m) => { try { localStorage.setItem(KEY, JSON.stringify(m)) } catch { /* private mode */ } }}
        kinds={["cafe", "rain", "pink", "binaural"]} timer={[25, 50]} fade={30}
        presets={{ focus: MIX_PRESETS["focus"]!, library: { label: "Kütüphane", mix: { master: 0.6, layers: { cafe: { on: true, volume: 0.25 }, pink: { on: true, volume: 0.2 } } } } }}
        binaural={{ preset: "beta" }}
        labels={{ title: "Odak modu", timer: "Çalışma oturumu", off: "Süresiz", minutes: (m) => `${m} dk`, presetNames: { focus: "Derin odak" } }}
        onTimerStart={(m) => { $status = `${m} dakikalık oturum başladı.` }}
        onTimerEnd={() => { $status = "Mola zamanı! Kalkın, biraz su için." }}
        onTimerCancel={() => { $status = "Oturum durduruldu." }} />
      <span sx={{ text: "sm", color: "muted" }} role="status">{() => $status}</span>
    </div>
  </Card>
}
