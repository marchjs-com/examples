import { AmbientMixer, type AmbientMix } from "march/studio"
import { audioContext } from "march/audio"
import { Toggle } from "march/ui"

// AmbientMixerLab: every AmbientMixer prop in one place, so you can see what each one changes and copy the line you need.
// AmbientMixer is a calm soundscape mixer: tiles for rain, forest, café, waves, fire, night, white / pink / brown noise
// and binaural beats, each with an animated drawing, an on / off switch and a volume slider; presets, a master volume
// and a sleep timer that fades everything out. Every sound is synthesized in the browser (march/studio/sounds).
//
// Props shown below: mix / bind:mix, onChange, kinds, presets, master, timer, fade, binaural, icons, animations,
// motion, manager, context, labels, class and the events onPlay, onStop, onTimerStart, onTimerEnd, onTimerCancel.
// Row: a layout helper for this page only; a small caption above each demonstration.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

export function AmbientMixerLab() {
  // context: where the AudioContext comes from. This lab stays silent until "Ses" is switched on (so its tests make
  // no sound); without it the mixer uses march/audio's shared context. null means "no audio here": the tiles still
  // switch and the mix still changes.
  let $audible = false
  const ctx = () => ($audible ? audioContext() : null)
  let $mix: AmbientMix = { master: 0.8, layers: {} }
  let $changes = 0
  let $event = ""
  const on = () => Object.entries($mix.layers).filter(([, l]) => l?.on).map(([k]) => `${k} açık`).join(", ")
  return <div sx={{ flex: "col", gap: 4 }}>
    <Toggle label="Ses" bind:value={$audible} />
    <Row title="bind:mix, onChange, kinds, presets, timer, fade, labels, events, context">
      {/* kinds: three tiles in this order. presets: one named mix of our own. timer: 1 or 5 minutes, fading over 10 s.
          labels: the title, a tile's name, the volume slider's name, the timer texts. */}
      <div class="lab-bind"><AmbientMixer bind:mix={$mix} onChange={() => $changes++} kinds={["rain", "forest", "white"]} context={ctx}
        presets={{ calm: { label: "Sakin", mix: { master: 0.7, layers: { forest: { on: true, volume: 0.6 } } } } }}
        timer={[1, 5]} fade={10}
        labels={{ title: "Lab sesleri", kinds: { rain: "Sağanak" }, volumeOf: (n) => `${n} düzeyi`, off: "Kapalı", minutes: (m) => `${m} dk` }}
        onPlay={() => { $event = "çalıyor" }} onStop={() => { $event = "durdu" }}
        onTimerStart={(m) => { $event = `zamanlayıcı ${m}` }} onTimerEnd={() => { $event = "bitti" }} onTimerCancel={() => { $event = "iptal" }} /></div>
      <span class="lab-state">{() => `${on() || "hepsi kapalı"} · ${$changes} değişiklik · ${$event}`}</span>
    </Row>
    <Row title="presets false, master false, timer false, icons false, animations, motion false, binaural, manager false, class">
      {/* The bare mixer: tiles only. icons={false} drops the drawings (animations would move them: rain's is off here).
          binaural: base tone and beat. manager={false}: ignore the app's AudioManager volume and mute. */}
      <div class="lab-bare"><AmbientMixer kinds={["brown", "binaural"]} presets={false} master={false} timer={false} icons={false}
        animations={{ rain: false }} motion={false} binaural={{ base: 150, preset: "theta" }} manager={false} context={ctx}
        labels={{ title: "Yalın" }} class="my-soundscape" /></div>
    </Row>
  </div>
}
