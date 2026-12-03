import { VolumeControl } from "march/player"
import { mediaPlayer } from "march/av"
import { Card } from "march/ui"

// VolumeControlLab: every VolumeControl prop in one place, so you can see what each one changes and copy the line you
// need. VolumeControl is a mute button plus a volume slider (optionally boosted past 100 %, with mono and balance
// settings). Use it in any media player; with a `player` it drives the audio, without one it is a bound number.
//
// Props shown below: player (a mediaPlayer, with boost), value / bind:value, muted / bind:muted, onMute, onChange, max
// (the boost limit), step, orientation, compact, wheel, advanced + mono / balance (bind and callbacks), showValue,
// format, icon, labels, size, inverse, color, motion, disabled and readonly.
// Row: a layout helper for this page only; a small caption above each demonstration.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

export function VolumeControlLab() {
  // A headless player with boost on, so its volume may go above 1 (up to the control's max). manager: false keeps it
  // out of the global player manager.
  const player = mediaPlayer(null, { duration: 30, volume: 0.6, boost: true, manager: false })
  // Reactive state for the bound controls: volume, mute flag, mono switch and balance, plus counters for the callbacks.
  let $vol = 0.4
  let $muted = false
  let $mutes = 0
  let $changes = 0
  let $mono = false
  let $balance = 0
  let $fx = 0
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="player (boost: max 2), advanced: mono + balance (bind), showValue">
      {/* 1. With a player: max={2} allows boosting to 200 %, showValue prints the percentage, and advanced adds a
          settings popover with a mono switch and a left / right balance, kept in $mono and $balance with bind. The
          callbacks only count how often they fire. Above 100 % the control turns warning-colored (is-boost). */}
      <span class="lab-player"><VolumeControl player={player} max={2} showValue advanced bind:mono={$mono} bind:balance={$balance}
        onMono={() => $fx++} onBalance={() => $fx++} /></span>
      <span class="lab-player-state">{() => `oynatıcı %${Math.round(player.volume() * 100)}${player.muted() ? " sessiz" : ""} · mono ${$mono ? "açık" : "kapalı"} · denge ${$balance} · fx ${$fx}`}</span>
    </Row>
    <Row title="bind:value, bind:muted, onMute, onChange, step, format, labels">
      {/* 2. Without a player: bind:value is the volume (0 to 1) and bind:muted the mute flag. The mute button remembers
          the volume, so unmuting returns to it. onMute and onChange count the events, step={0.1} sets how far a key or
          the wheel moves, format shapes the percentage, and labels translates the accessible names ("Sustur" is "Mute",
          "Ses" is "Volume", "Ses ayarları" is "Sound settings", "Tek kanal" is "Mono", "Denge" is "Balance"). */}
      <span class="lab-bound"><VolumeControl bind:value={$vol} bind:muted={$muted} onMute={() => $mutes++} onChange={() => $changes++} step={0.1} showValue
        format={(v: number) => `%${Math.round(v * 100)}`} labels={{ mute: "Sustur", volume: "Ses", settings: "Ses ayarları", mono: "Tek kanal", balance: "Denge" }} /></span>
      <span class="lab-bound-state">{() => `ses ${$vol} · ${$muted ? "sessiz" : "açık"} · ${$mutes} susturma · ${$changes} değişim`}</span>
    </Row>
    <Row title="compact + vertical (üstüne gel), size sm, color, wheel false">
      {/* 3. compact folds the slider into a popover that opens on hover or focus; orientation="vertical" makes that
          slider stand up. size="sm" and color restyle it, and wheel={false} stops the mouse wheel from changing the
          volume. */}
      <VolumeControl bind:value={$vol} compact orientation="vertical" size="sm" color="brand-orange" wheel={false} />
    </Row>
    <Row title="vertical (satır içi), motion false, kendi ikonu (icon)">
      {/* 4. A vertical slider shown inline (not in a popover). motion={false} switches the animation off, and icon is a
          function of the level (0 to 3) and the mute flag that returns your own symbol. */}
      <VolumeControl bind:value={$vol} orientation="vertical" motion={false} icon={(level: number, muted: boolean) => <span>{muted ? "🔇" : ["🔈", "🔉", "🔊", "📢"][level]}</span>} />
    </Row>
    <Row title="disabled · readonly">
      {/* 5. States. disabled: dimmed, and the slider and button cannot be used. readonly: shows the level but cannot
          change it. */}
      <span class="lab-off"><VolumeControl value={0.5} disabled /></span>
      <VolumeControl value={0.3} readonly />
    </Row>
    {/* m:theme="night" switches the theme for this subtree only. inverse draws the control for a dark background. It
        shares the player of example 1. */}
    <Card m:theme="night">
      <VolumeControl player={player} inverse color="brand-blue" />
    </Card>
  </div>
}
