import { PianoKeys } from "march/studio"
import { Toggle } from "march/ui"

// PianoKeysLab: every PianoKeys prop in one place, so you can see what each one changes and copy the line you need.
// PianoKeys is a playable keyboard: real key proportions, velocity from where a key is hit (nearer the front: louder),
// glissando, several fingers, the computer keyboard, marked and externally pressed notes. It makes no sound: wire
// onNoteOn / onNoteOff to a synth, a sampler or MIDI out (see RainbowChimes). Here the events only count, so the lab
// is silent and its tests need no audio.
//
// Props shown below: from, to, onNoteOn, onNoteOff, noteLabels, nameStyle, computerKeys, keyHints, global (described),
// sustain, highlight (list and map), active, velocity, size, orientation, colors, color, motion, pressMotion,
// disabled, readonly, labels and class.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

export function PianoKeysLab() {
  let $last = "—"
  let $ons = 0
  let $offs = 0
  let $pedal = false
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="from, to, onNoteOn, onNoteOff, velocity sabit, labels, motion false">
      {/* One octave, C4 (60) to C5 (72): 13 keys. velocity={0.8}: every press gives 0.8 instead of the position.
          labels.key names each key for screen readers; motion={false} drops the key depth and the glow. */}
      <span class="lab-basic"><PianoKeys from="C4" to="C5" velocity={0.8} motion={false}
        labels={{ keyboard: "Deneme klavyesi", key: (n: number, name: string) => `${name} (${n})` }}
        onNoteOn={(n: number, v: number) => { $ons++; $last = `${n} @ ${v}` }} onNoteOff={() => $offs++} /></span>
      <span class="lab-basic-state">{() => `son ${$last} · ${$ons} basış · ${$offs} bırakış`}</span>
    </Row>
    <Row title="computerKeys, keyHints false, sustain, noteLabels true, nameStyle solfege">
      {/* computerKeys: A W S E D… play while the keyboard has focus (Z / X octave, Space holds the pedal).
          global (not used here, it would catch the keys of the whole page) lets them work anywhere.
          keyHints={false} hides the letters; sustain: the pedal from outside (released notes keep sounding). */}
      <Toggle label="Sürdürme pedalı" bind:value={$pedal} />
      <span class="lab-computer"><PianoKeys from="C3" to="B3" computerKeys keyHints={false} sustain={() => $pedal} noteLabels nameStyle="solfege" /></span>
    </Row>
    <Row title="highlight (liste ve renk haritası), active">
      {/* highlight: a list of notes (the accent) or a map note → colour token / true. active: shown pressed from
          outside (playback, MIDI in), here an E minor chord. */}
      <span class="lab-scale"><PianoKeys from="C4" to="C5" highlight={["C4", "D4", "E4", "G4", "A4"]} noteLabels={false} /></span>
      <span class="lab-active"><PianoKeys from="C4" to="C5" highlight={{ E4: "brand-green", G4: true, B4: true }} active={[64, 67, 71]} /></span>
    </Row>
    <Row title="size sm, orientation vertical, colors rainbow, color, pressMotion, class">
      {/* orientation="vertical": low notes at the bottom, as a piano roll's side. colors="rainbow": a HADİ colour
          per note. pressMotion: your own press effect (key element, note, velocity), or false for none. */}
      <div sx={{ flex: ["row", "wrap"], gap: 3 }}>
        <span class="lab-vertical"><PianoKeys from="C4" to="C5" size="sm" orientation="vertical" colors="rainbow" /></span>
        <PianoKeys from="C4" to="G4" color="brand-pink" class="my-keys"
          pressMotion={(key: HTMLElement) => { key.style.outline = "2px solid currentColor"; setTimeout(() => { key.style.outline = "" }, 200) }} />
      </div>
    </Row>
    <Row title="disabled, readonly">
      {/* disabled: dimmed and not playable. readonly: shown normally but not playable (a display of notes). */}
      <span class="lab-disabled"><PianoKeys from="C4" to="E4" disabled onNoteOn={() => $ons++} /></span>
      <PianoKeys from="C4" to="E4" readonly active={[62]} />
    </Row>
  </div>
}
