import { EffectChain } from "march/studio"
import { Button } from "march/ui"
import { effectChain } from "march/afx"
import { demoSound } from "march/afx/demo"
import { delay } from "march/afx/effects/delay"
import { reverb } from "march/afx/effects/reverb"
import "march/afx/effects/chorus"
import "march/afx/effects/tremolo"

// EchoCanyon: shout into a canyon and hear it answer.
// A drum loop made in code (march/afx/demo: no file, no borrowed music) plays through two effects, a ping-pong delay
// and a big reverb. The rack below is the chain itself: drag a row, switch one off, lower its dry / wet, or add the
// chorus and the tremolo from the "Efekt ekle" menu, and you hear it at once while the loop plays.
// Use this pattern when you want a playful effect rack over a sound you make or load yourself.
export function EchoCanyon() {
  // The chain is plain JSON: [{ type, params, id?, on?, mix? }]. EffectChain writes it, effectChain() plays it.
  // delay() and reverb() are the effects' makers: they fill in every default and register the effect.
  let $fx = [delay({ mode: "ping-pong", time: 320, feedback: 0.45 }, { mix: 0.5 }), reverb({ space: "cathedral" }, { mix: 0.35 })]
  let $playing = false
  // One AudioContext for the page. It starts suspended: browsers allow sound only after a click (resume() below).
  const ctx = new AudioContext()
  // effectChain follows the $fx list: same ids keep their running effect, so dragging or switching never clicks.
  const chain = effectChain(ctx, { output: ctx.destination, effects: () => $fx })
  let sound: ReturnType<typeof demoSound> | null = null
  const toggle = () => {
    if ($playing) { sound?.stop(); sound = null; $playing = false; return }
    void ctx.resume()
    // A looping drum groove, connected to the chain's input; the chain's output goes to the speakers.
    sound = demoSound(ctx, "drums", { loop: true })
    sound.output.connect(chain.input)
    sound.start()
    $playing = true
  }
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    <div sx={{ flex: ["row", "center"], gap: 3 }}>
      {/* A real March Button (not a raw <button>): it gets the theme, focus ring and sizes. */}
      <Button variant="primary" on:click={toggle}>{() => ($playing ? "Sessiz" : "Kanyona bağır 🏜️")}</Button>
      <span sx={{ color: "muted" }}>{() => `${$fx.filter((s) => s.on !== false).length} efekt açık`}</span>
    </div>
    {/* types limits the add menu to these four; ab={false} hides the A / B switch to keep this rack small. */}
    <EffectChain bind:value={$fx} types={["delay", "reverb", "chorus", "tremolo"]} ab={false} labels={{ title: "Kanyon", add: "Efekt ekle" }} />
  </div>
}
