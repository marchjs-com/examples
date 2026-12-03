import { JogWheel } from "march/player"
import { mediaPlayer } from "march/av"
import { Card, Button } from "march/ui"

// JogWheelLab: every JogWheel prop in one place, so you can see what each one changes and copy the line you need.
// JogWheel is a DJ-style scrub wheel: drag around it to move through time, flick it and it coasts on, arrow keys move
// one detent and Page keys a whole turn. Use it for fine, tactile scrubbing (video editing, audio cueing) where a
// seekbar is too coarse; for plain progress use Seekbar.
//
// Props shown below: player (it seeks and pauses / plays it), value / bind:value, onChange, duration, secondsPerTurn,
// detents, spin, momentum, coast, pauseWhileScrub, size (sm / md / lg / px), color, label, center (a function, a node
// or false), format, valueText, grooves, motion, roleDescription, onScrubStart / onScrubEnd, disabled, readonly and
// aria-label.
export function JogWheelLab() {
  // A headless player: no <audio> element, time simply advances while it plays. manager: false keeps it out of the
  // global "one player at a time" manager, so this lab does not pause anything else on the page.
  const player = mediaPlayer(null, { duration: 21, manager: false })
  // Reactive state for the wheel that is not tied to a player, plus counters for the change and scrub events.
  let $t = 30
  let $changes = 0
  let $starts = 0
  let $ends = 0
  return <div sx={{ flex: "col", gap: 4 }}>
    <div sx={{ flex: ["row", "wrap", "center"], gap: 5 }}>
      {/* 1. A wheel on a player: dragging seeks it, and the player is paused while the wheel is held and resumed after
          (pauseWhileScrub, on by default). secondsPerTurn={4} means one full turn is four seconds; detents={16} draws
          sixteen ticks per turn, so an arrow key moves a quarter second. coast={1200} lets a flick glide for up to 1.2
          s. onScrubStart / onScrubEnd count the presses and releases. color tints the marker and ring. */}
      <span class="lab-player"><JogWheel player={player} secondsPerTurn={4} detents={16} label="Oynatıcı" color="brand-pink" coast={1200}
        onScrubStart={() => $starts++} onScrubEnd={() => $ends++} /></span>
      {/* 2. A wheel without a player: bind:value is the time in seconds and duration={245} gives it an end. spin={false}
          keeps it still (nothing is playing), momentum={false} stops the coasting after a flick, and
          pauseWhileScrub={false} is irrelevant without a player but shows the switch. size="lg" is the 220 px wheel.
          format is the text in the middle ("0:30"); valueText is what a screen reader hears ("30 / 245 saniye":
          30 of 245 seconds). */}
      <span class="lab-bound"><JogWheel bind:value={$t} onChange={() => $changes++} duration={245} secondsPerTurn={8} spin={false} momentum={false} pauseWhileScrub={false}
        size="lg" label="Değer" format={(s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`}
        valueText={(s: number, d: number) => `${Math.round(s)} / ${d} saniye`} /></span>
      {/* 3. Make it yours: a pixel size, grooves={false} removes the platter's grooves, detents={0} removes the ticks,
          center takes any node (here an emoji), roleDescription renames the role for screen readers and aria-label
          names the wheel without a visible label. */}
      <JogWheel value={5} size={110} grooves={false} detents={0} center={<span sx={{ text: "xl" }}>🎧</span>} roleDescription="sarma çarkı" aria-label="Düğüm ortalı" />
      {/* 4. center={false} leaves the middle empty; motion={false} turns off spinning and coasting. */}
      <JogWheel value={8} size="sm" center={false} motion={false} color="brand-green" label="Hareketsiz" />
      {/* 5. States. disabled: dimmed, out of the tab order, cannot scrub. readonly: shows the value but cannot be
          changed; its center is a function that renders the seconds in bold. */}
      <span class="lab-jog-off"><JogWheel value={3} size="sm" disabled label="Kapalı" /></span>
      <JogWheel value={3} size="sm" readonly center={(s: number) => <b>{Math.round(s)}s</b>} label="Salt okunur" />
    </div>
    {/* A play / pause button for the player, and the state line the tests read. player.time() is a live accessor. */}
    <div sx={{ flex: ["row", "center"], gap: 2 }}>
      <Button size="sm" class="lab-play" on:click={() => void player.toggle()}>{() => (player.playing() ? "Duraklat" : "Çal")}</Button>
      <span class="lab-state">{() => `oynatıcı ${player.time().toFixed(1)} sn · değer ${$t} · ${$changes} değişim · ${$starts} başla / ${$ends} bitti`}</span>
    </div>
    {/* m:theme="night" switches the theme for this subtree only: check the wheel on a dark background. The same player
        drives this second wheel, so both wheels always show the same time. */}
    <Card m:theme="night">
      <JogWheel player={player} size="sm" label="Koyu zeminde" />
    </Card>
  </div>
}
