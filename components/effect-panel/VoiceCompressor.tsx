import { EffectPanel } from "march/studio"
import { Button, Card } from "march/ui"
import { effectChain } from "march/afx"
import { demoSound } from "march/afx/demo"
import { compressor } from "march/afx/effects/compressor"

// VoiceCompressor: the compressor of a voice recording app, with the settings a sound engineer expects.
// A synthesized voice (march/afx/demo, no recording) runs through a real compressor (march/afx: the browser's own
// DynamicsCompressorNode). The panel shows every setting with its unit ("-24 dB", "4.0:1", "0.010 s") and writes the
// effect while it plays. Only the settings a beginner needs are shown first; "Tüm ayarlar" shows the rest.
// Use this pattern for a settings card of one effect inside a recording or podcast app.
export function VoiceCompressor() {
  let $comp = compressor({ threshold: -30, ratio: 4, makeup: 6 })
  let $all = false
  let $playing = false
  const ctx = new AudioContext()
  // A chain of one effect: it follows $comp, so every slider move is heard (glided, no clicks).
  const chain = effectChain(ctx, { output: ctx.destination, effects: () => [$comp] })
  let sound: ReturnType<typeof demoSound> | null = null
  const toggle = () => {
    if ($playing) { sound?.stop(); sound = null; $playing = false; return }
    void ctx.resume()
    sound = demoSound(ctx, "voice", { loop: true })
    sound.output.connect(chain.input)
    sound.start()
    $playing = true
  }
  return <Card sx={{ p: 4 }}>
    <div sx={{ flex: "col", gap: 3 }}>
      <div sx={{ flex: ["row", "center"], gap: 2 }}>
        <Button variant="primary" on:click={toggle}>{() => ($playing ? "Durdur" : "Sesi dinle")}</Button>
        <Button variant="ghost" on:click={() => { $all = !$all }}>{() => ($all ? "Temel ayarlar" : "Tüm ayarlar")}</Button>
      </div>
      {/* only: which params to show and in which order. labels.param renames them; labels.value writes the value
          text (here the ratio as "4 : 1"). The panel is rebuilt when $all changes, so the list of rows follows it. */}
      {() => <EffectPanel bind:value={$comp} only={$all ? undefined : ["threshold", "ratio", "makeup"]}
        labels={{
          reset: "Hepsini sıfırla",
          param: (k: string) => ({ threshold: "Eşik", ratio: "Oran", knee: "Diz", attack: "Atak", release: "Bırakma", makeup: "Kazanç" } as Record<string, string>)[k],
          value: (v: number, spec?: { unit?: string }) => (spec?.unit === ":1" ? `${v.toFixed(1)} : 1` : undefined),
        }} />}
    </div>
  </Card>
}
