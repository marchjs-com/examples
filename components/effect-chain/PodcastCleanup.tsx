import { EffectChain } from "march/studio"
import { Button, Card } from "march/ui"
import { effectChain } from "march/afx"
import { demoSound } from "march/afx/demo"
import { VOICE_PRESETS } from "march/afx/presets"

// PodcastCleanup: clean up a noisy voice recording the way a podcast editor does.
// The sound is a synthesized voice with hiss, hum, room echo and clicks (march/afx/demo "noisy-voice"). Pick a ready
// voice chain from the presets menu (podcast voice, clean voice, broadcast, phone call cleanup), then fine-tune it:
// open a row to edit its params, and compare two versions with A / B. Compressors and limiters show how much they
// turn the voice down (gain reduction meters), and "Save as preset" keeps your own chain on this device.
// Use this pattern for any "process a recording" screen: voice notes, podcasts, interviews, lessons.
export function PodcastCleanup() {
  // Start from the "Podcast voice" preset; every step already has an id, so edits keep the running effects.
  let $fx = VOICE_PRESETS[0]!.chain.map((s) => ({ ...s, params: { ...s.params } }))
  let $playing = false
  let $side = "a"
  const ctx = new AudioContext()
  // The running chain: EffectChain reads its gain reduction (chain={chain}) to draw the meters.
  const chain = effectChain(ctx, { output: ctx.destination, effects: () => $fx })
  let sound: ReturnType<typeof demoSound> | null = null
  const toggle = () => {
    if ($playing) { sound?.stop(); sound = null; $playing = false; return }
    void ctx.resume()
    sound = demoSound(ctx, "noisy-voice", { loop: true })
    sound.output.connect(chain.input)
    sound.start()
    $playing = true
  }
  return <Card sx={{ p: 4 }}>
    <div sx={{ flex: "col", gap: 3 }}>
      <div sx={{ flex: ["row", "center"], gap: 3 }}>
        <Button variant="primary" on:click={toggle}>{() => ($playing ? "Durdur" : "Kaydı dinle")}</Button>
        {/* onAb tells which version you are hearing; the chain itself changes under the same $fx. */}
        <span sx={{ color: "muted" }}>{() => `Şu an ${$side.toUpperCase()} sürümü · ${$fx.length} adım`}</span>
      </div>
      {/* presets: ready chains in the shape { label, desc, chain } (march/afx/presets has voice and mastering ones).
          storageKey: where "Save as preset" keeps your own chains (localStorage, this device only).
          chain: the running effectChain, for the gain reduction meters on dynamics rows.
          labels: every text of the rack, here in Turkish. */}
      <EffectChain kind="audio" bind:value={$fx} chain={chain} presets={VOICE_PRESETS} storageKey="podcast-cleanup-presets"
        onAb={(s: "a" | "b") => { $side = s }}
        labels={{ title: "Ses temizliği", presets: "Hazır zincirler", save: "Hazır ayar olarak kaydet", add: "Efekt ekle", mix: "Kuru / ıslak", bypass: "Açık", copy: "JSON'u kopyala", copied: "Kopyalandı" }} />
    </div>
  </Card>
}
