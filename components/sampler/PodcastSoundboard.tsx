import { Sampler, type SamplerPad } from "march/studio"
import { Card } from "march/ui"

// PodcastSoundboard: the jingle board of a live podcast. The host fires a jingle, applause or a transition from a pad
// or its key; each pad can take the host's own file (drop it on the pad, or "Ses yükle" under the editor), and the
// editor trims it, sets its gain and play mode. The "on air" log below lists what was played. Use this pattern for a
// soundboard in a streaming, radio or presentation tool: pads are JSON (bind:pads) you can save with the show.
const BOARD: SamplerPad[] = [
  { id: "intro", sound: "stab", label: "Açılış", mode: "oneshot", color: "brand-orange" },
  { id: "applause", sound: "shaker", label: "Alkış", gain: 1.3, color: "brand-green" },
  { id: "swoosh", sound: "crash", label: "Geçiş", start: 0.05, color: "brand-blue" },
  { id: "drum", sound: "snare", label: "Trampet", color: "brand-blue" },
  { id: "laugh", sound: "blip", label: "Gülüş", pitch: 4, color: "brand-pink" },
  { id: "ding", sound: "cowbell", label: "Doğru!", pitch: 12, color: "brand-gold" },
  { id: "buzz", sound: "zap", label: "Yanlış!", pitch: -12, color: "brand-purple" },
  { id: "bed", sound: "bass", label: "Altyapı", mode: "loop", gain: 0.6, color: "brand-purple" },
]

export function PodcastSoundboard() {
  let $board = BOARD
  let $log: string[] = []
  return <Card sx={{ p: 4 }}>
    <div sx={{ flex: "col", gap: 3 }}>
      {/* bind:pads: edits from the editor (trim, gain, pitch, mode, choke, a loaded file's name) are written here.
          onHit: which pad (index) and how hard (0–1); we keep the last five for the show notes.
          parts={["editor"]}: pads and the editor, no keys mode. global (not set here) would let the keys work
          anywhere on the page while you type the show notes elsewhere (never inside a text field). */}
      <Sampler bind:pads={$board} parts={["editor"]} color="brand-orange"
        labels={{ load: "Ses yükle", oneshot: "Tek sefer", gate: "Basılıyken", loop: "Döngü" }}
        onHit={(i) => { $log = [$board[i]?.label ?? "?", ...$log].slice(0, 5) }} />
      <span role="status" sx={{ text: "sm", color: "muted" }}>{() => ($log.length ? `Yayında: ${$log.join(" · ")}` : "Henüz ses çalınmadı.")}</span>
    </div>
  </Card>
}
