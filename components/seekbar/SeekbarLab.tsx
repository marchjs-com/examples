import { Seekbar, PlayButton, TimeDisplay } from "march/player"
import { mediaPlayer } from "march/av"
import { Card } from "march/ui"

// SeekbarLab: every Seekbar prop in one place, so you can see what each one changes and copy the line you need.
// Seekbar is the progress / position slider of a player: chapters, skippable ranges, marks, a loop, buffering, a heat
// strip, a waveform and a hover preview. Use it bound to a player, or alone over any range of numbers.
//
// Props shown below: player, value (bind) / duration, onSeek / onSeekStart / onSeekEnd / onScrub, live, buffered,
// chapters, ranges (intro, recap, credits), marks (dot, avatar) + onMark, snap, loop, thumbnail + thumbnailWidth,
// heat + heatShow, waveform / peaks, bubble, thumb, keyStep / fineStep / pageStep, size, color, motion, format,
// valueText, labels, disabled, class.

// Picks a preview tile for a time: one tile per 20 seconds from a 4 × 3 sprite of 160 × 90 px images.
const tile = (t: number) => { const i = Math.min(11, Math.floor(t / 20)); return { url: "/media/video-thumbs.jpg", x: (i % 4) * 160, y: Math.floor(i / 4) * 90, w: 160, h: 90 } }
// Skippable sections: an intro, a recap and the credits, each with a start, an end, a kind and a label.
const RANGES = [{ start: 0, end: 12, kind: "intro", label: "Giriş" }, { start: 60, end: 75, kind: "recap", label: "Özet" }, { start: 225, end: 240, kind: "credits", label: "Jenerik" }]
// Marks: a plain dot (bookmark) and one with an avatar and a colour (a comment from a friend).
const MARKS = [{ time: 50, label: "Yer imi" }, { time: 120, label: "Ece: harika", avatar: "/media/cover-3.jpg", color: "brand-pink" as const }]

export function SeekbarLab() {
  // A 240-second player whose media item carries chapters, a heat strip and waveform peaks; the bar reads all of
  // them from the player. setLoop(100, 140) sets an A-B loop, drawn as two pins on the bar.
  const player = mediaPlayer({ src: "demo:lab", title: "Yolculuk", chapters: [{ start: 0, title: "Başlangıç" }, { start: 80, title: "Orta" }, { start: 170, title: "Son" }],
    heat: [0.2, 0.4, 0.9, 0.6, 0.3, 0.7, 0.5, 0.2], peaks: Array.from({ length: 80 }, (_, i) => 0.3 + 0.6 * Math.abs(Math.sin(i * 0.4))) }, { duration: 240 })
  player.setLoop(100, 140)
  // Reactive state: $t is the value of the standalone bar; $log shows the last event; $scrub shows the hover time.
  let $t = 60
  let $log = ""
  let $scrub = ""
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* 1. Bound to a player. The bar takes position, chapters, heat, peaks and the A-B loop from it.
        - live: treat the media as a live stream (the end is "now"). heatShow="always": the heat strip is always on.
        - thumbnail + thumbnailWidth: a function returns the preview tile for the hovered time; 128 px wide.
        - ranges: skippable sections; marks: bookmarks and avatar comments; onMark runs when a mark is pressed.
        - size="lg" and color: bigger bar in a theme color token.
        - onScrub: the time under the pointer while hovering or dragging, or null when it leaves. */}
    <div class="lab-player">
      <Seekbar player={player} live heatShow="always" thumbnail={tile} thumbnailWidth={128} ranges={RANGES} marks={MARKS}
        onMark={(m: { label?: string }) => { $log = `işaret: ${m.label}` }} size="lg" color="brand-purple"
        onScrub={(s: number | null) => { $scrub = s == null ? "" : `${Math.round(s)} sn` }} />
    </div>
    {/* The player's own play button and time display, plus the event log and the scrub readout. */}
    <div sx={{ flex: ["row", "center", "between"], gap: 2 }}>
      <PlayButton player={player} size="sm" />
      <small class="lab-log">{() => $log}</small>
      <small>{() => $scrub}</small>
      <TimeDisplay player={player} size="sm" />
    </div>
    {/* 2. Standalone, without a player: bind:value and duration={180} make it a plain slider.
        - buffered: the loaded parts (0–120 s). chapters={[]}: none. snap={false}: no snapping to chapter starts.
        - keyStep / fineStep / pageStep: arrow key moves 10 s, Shift+arrow 2 s, Page keys a quarter of the length.
        - onSeek / onSeekStart / onSeekEnd: the value on each jump, and the start and end of a drag.
        - peaks={false}, heat={false}: no waveform or heat strip. loop={{ a: 20, b: null }}: only point A is set.
        - motion={false}: no animation. labels.seek: the accessible name. valueText: the spoken value ("60 / 180
          saniye" = seconds); format: the number shown in the bubble. */}
    <div class="lab-bound">
      <Seekbar bind:value={$t} duration={180} buffered={[{ start: 0, end: 120 }]} chapters={[]} snap={false} keyStep={10} fineStep={2} pageStep={0.25}
        onSeek={(s: number) => { $log = `atla: ${s}` }} onSeekStart={() => { $log = "başladı" }} onSeekEnd={(s: number) => { $log = `bitti: ${s}` }}
        peaks={false} heat={false} loop={{ a: 20, b: null }} motion={false} labels={{ seek: "Bölüm konumu" }}
        valueText={(s: number, d: number) => `${Math.round(s)} / ${d} saniye`} format={(s: number) => `${Math.round(s)} sn`} />
      <small class="lab-value">{() => `${$t} sn`}</small>
    </div>
    {/* 3. Make it yours: thumb replaces the handle with your node, bubble draws the hover tooltip from the info it is
        given (it has the hovered time), and waveform is a function that receives the bar's width in px and returns
        any node (here it just prints the width). */}
    <div class="lab-own">
      <Seekbar value={30} duration={120} size="sm" thumb={<span>🚀</span>} bubble={(i: { time: number }) => <strong>{`→ ${Math.round(i.time)} sn`}</strong>}
        waveform={(w: number) => <small>{`dalga alanı: ${Math.round(w)} px`}</small>} class="lab-wave" />
    </div>
    {/* 4. Disabled: thumb={false} and bubble={false} remove the handle and the tooltip; disabled blocks all input and
        sets aria-disabled. */}
    <div class="lab-off"><Seekbar value={30} duration={120} thumb={false} bubble={false} disabled /></div>
    {/* m:theme="night" switches the theme for this subtree only, to check the bar on a dark background. */}
    <Card m:theme="night"><Seekbar player={player} /></Card>
  </div>
}
