import { SoundPad } from "march/studio"
import type { OneShotName, OneShotOptions } from "march/studio/sounds"
import { audioContext } from "march/audio"
import { Toggle } from "march/ui"

// SoundPadLab: every SoundPad prop in one place, so you can see what each one changes and copy the line you need.
// SoundPad is a small sound-design board for the procedural one-shots of march/studio/sounds (whoosh, swipe, pop,
// click, tick, toggle, success, notify, error): press a pad to hear it, shape it with knobs, see its waveform, export it
// as a WAV file, and switch March's UI sound kit on or off for the whole app.
//
// Props shown below: value / bind:value, params / bind:params, onChange, sounds, preview, download, uiToggle,
// sampleRate, motion, context, labels, onPlay, onExport and class.
// Row: a layout helper for this page only; a small caption above each demonstration.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

export function SoundPadLab() {
  // context: where the AudioContext comes from. Silent until "Ses" is on (so the tests make no sound); the waveform,
  // the knobs and the WAV export work without audio.
  let $audible = false
  const ctx = () => ($audible ? audioContext() : null)
  let $sound: OneShotName = "whoosh"
  let $params: Partial<Record<OneShotName, OneShotOptions>> = {}
  let $changes = 0
  let $event = ""
  return <div sx={{ flex: "col", gap: 4 }}>
    <Toggle label="Ses" bind:value={$audible} />
    <Row title="bind:value, bind:params, onChange, onPlay, onExport, sampleRate, labels, context">
      {/* onExport replaces the download: it gets the WAV Blob and its file name. sampleRate={8000}: a tiny file.
          labels: every text, here the title, the play button, the direction choices, a knob name and the saved message. */}
      <div class="lab-full"><SoundPad bind:value={$sound} bind:params={$params} onChange={() => $changes++} context={ctx} sampleRate={8000}
        onPlay={(n) => { $event = `çalındı ${n}` }} onExport={(wav, name) => { $event = `${name} ${wav.type}` }}
        labels={{ title: "Lab pedi", play: "Dinle", up: "Yukarı", down: "Aşağı", knobs: { volume: "Güç" }, saved: (f) => `${f} hazır` }} /></div>
      <span class="lab-state">{() => `${$sound} · ${$changes} seçim · ${$event} · ${JSON.stringify($params)}`}</span>
    </Row>
    <Row title="sounds, preview false, download false, uiToggle false, motion false, class">
      <div class="lab-small"><SoundPad sounds={["success", "error"]} preview={false} download={false} uiToggle={false} motion={false} context={ctx} class="my-pad" /></div>
    </Row>
  </div>
}
