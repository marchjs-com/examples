import { SpeedControl } from "march/player"
import { mediaPlayer } from "march/av"
import { Card } from "march/ui"

// SpeedControlLab: every SpeedControl prop in one place, so you can see what each one changes and copy the line you
// need. SpeedControl picks a playback speed: preset buttons, fine steps, and optional switches for keeping the pitch and
// for skipping silences. Use it in any media player; with a `player` it sets the rate for you, without one it is just a
// number you bind.
//
// Props shown below: player, value / bind:value, onChange, presets, min, max, step, compact, fine, pitchToggle,
// smartToggle, preservePitch / bind:preservePitch + onPreservePitch, smartSpeed / bind:smartSpeed + onSmartSpeed,
// format, keys, labels, size, inverse, color, motion and disabled.
// Row: a layout helper for this page only; a small caption above each demonstration.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

export function SpeedControlLab() {
  // A headless player: no <audio> element; it keeps the rate and the preserve-pitch flag the control writes to it.
  const player = mediaPlayer(null, { duration: 60, manager: false })
  // Reactive state for the bound control: the rate, how many times it changed, and the two switches with counters
  // for their callbacks.
  let $rate = 1
  let $changes = 0
  let $pitch = true
  let $pitchCalls = 0
  let $smart = false
  let $smartCalls = 0
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="player (setRate / setPreservePitch), onPreservePitch, onSmartSpeed">
      {/* 1. With a player the control reads and sets player.rate() and the preserve-pitch flag itself. The two
          callbacks only count how often the switches are used. */}
      <span class="lab-player"><SpeedControl player={player} onPreservePitch={() => $pitchCalls++} onSmartSpeed={() => $smartCalls++} /></span>
      <span class="lab-player-state">{() => `oynatıcı ${player.rate()}× · perde ${player.preservePitch() ? "korunuyor" : "değişiyor"} · ${$pitchCalls} perde, ${$smartCalls} akıllı`}</span>
    </Row>
    <Row title="bind:value, onChange, presets, min / max / step, format, bind:preservePitch, bind:smartSpeed, labels">
      {/* 2. Without a player: bind:value is the rate. presets lists the quick buttons, min / max / step bound and size
          the fine "+" and "-" steps, format shapes every speed text ("x1.25"), bind:preservePitch and bind:smartSpeed
          keep the two switches in your state, onChange counts changes, and labels translates every piece of text
          ("Hız" is "Speed", "Perdeyi koru" is "Keep pitch", "Akıllı hız" is "Smart speed"). */}
      <span class="lab-bound"><SpeedControl bind:value={$rate} onChange={() => $changes++} presets={[1, 1.25, 1.5, 2, 3]} min={0.5} max={3} step={0.1}
        format={(r: number) => `x${r}`} bind:preservePitch={$pitch} bind:smartSpeed={$smart}
        labels={{ speed: "Hız", presets: "Hazır hızlar", slower: "Yavaşlat", faster: "Hızlandır", preservePitch: "Perdeyi koru", smartSpeed: "Akıllı hız", smartHint: "Sessizlikleri atlar" }} /></span>
      <span class="lab-bound-state">{() => `hız ${$rate} · ${$changes} değişim · perde ${$pitch ? "açık" : "kapalı"} · akıllı ${$smart ? "açık" : "kapalı"}`}</span>
    </Row>
    <Row title="compact, size sm, color, motion false, keys false">
      {/* 3. compact folds everything into one small trigger button that opens a popover (good for a player bar).
          size="sm", color and motion={false} restyle it; keys={false} turns off the "<" and ">" shortcuts. It shares
          $rate with the control above, so changing one moves the other. */}
      <span class="lab-compact"><SpeedControl bind:value={$rate} compact size="sm" color="brand-orange" motion={false} keys={false} /></span>
    </Row>
    <Row title="fine false, pitchToggle false, smartToggle false (yalnız hazır hızlar)">
      {/* 4. Presets only: fine={false} removes the fine steps, and the two toggles are hidden. */}
      <SpeedControl bind:value={$rate} fine={false} pitchToggle={false} smartToggle={false} presets={[0.5, 1, 2]} />
    </Row>
    <Row title="disabled">
      {/* 5. disabled: dimmed and not focusable, and it cannot change. */}
      <span class="lab-off"><SpeedControl value={1.5} disabled fine={false} /></span>
    </Row>
    {/* m:theme="night" switches the theme for this subtree only. inverse draws the control for a dark background, and
        color tints its accent. It uses the same player as example 1. */}
    <Card m:theme="night">
      <SpeedControl player={player} compact inverse color="brand-blue" />
    </Card>
  </div>
}
