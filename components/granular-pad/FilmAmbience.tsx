import { GranularPad } from "march/studio"
import type { GranularParams } from "march/studio/sounds"
import { Button, Card } from "march/ui"
import { audioContext } from "march/audio"

// FilmAmbience: a sound designer turns a song into a dreamy background bed for a film scene.
// The song (/media/melody.wav) is decoded with Web Audio (fetch + decodeAudioData) into an AudioBuffer for the pad.
// Long, scattered grains an octave down blur the melody into a texture; "Sahneye ekle" saves the current settings as a
// cue, so the editor can come back to them.
// Use this pattern when a granular texture is a tool inside a bigger editor: keep the params, save them, reuse them.
export function FilmAmbience() {
  let $params: Partial<GranularParams> = { grainSize: 0.25, pitch: -12, cloud: 0.6, density: 12, position: 0.2 }
  let $buffer: AudioBuffer | null = null
  let $cues: string[] = []
  // decodeAudioData needs no click; only the sound itself waits for the first Play.
  const ctx = audioContext()
  if (ctx) fetch("/media/melody.wav").then((r) => r.arrayBuffer()).then((b) => ctx.decodeAudioData(b)).then((buf) => { $buffer = buf }, () => {})
  const save = () => { $cues = [...$cues, `Sahne ${$cues.length + 1}: %${Math.round(($params.position ?? 0) * 100)}, ${$params.pitch} yarım ton`] }
  return <Card sx={{ p: 4 }} style={{ maxWidth: "32rem" }}>
    <div sx={{ flex: "col", gap: 3 }}>
      {/* buffer is read once when the pad is made, so the pad is built when the decoded song arrives. bind:params
          keeps $params up to date on every drag, key, knob and freeze, so "Sahneye ekle" always saves what you hear. */}
      {() => ($buffer
        ? <GranularPad bind:params={$params} buffer={$buffer} labels={{ title: "Ambiyans: melodi" }} />
        : <span sx={{ text: "sm", color: "muted" }}>Şarkı çözülüyor…</span>)}
      <div sx={{ flex: ["row", "center"], gap: 2 }}>
        <Button variant="primary" on:click={save}>Sahneye ekle</Button>
        <span sx={{ text: "sm", color: "muted" }}>{() => `${$cues.length} kayıtlı ayar`}</span>
      </div>
      {() => $cues.map((c) => <span sx={{ text: "sm" }}>{c}</span>)}
    </div>
  </Card>
}
