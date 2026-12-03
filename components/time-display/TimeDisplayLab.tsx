import { TimeDisplay, PlayButton } from "march/player"
import { mediaPlayer } from "march/av"
import { Badge, Card } from "march/ui"

// TimeDisplayLab: every TimeDisplay prop in one place, so you can see what each one changes and copy the line you need.
// TimeDisplay shows the playback time ("1:23 / 4:05"), and a click on it switches between showing the total, the elapsed
// or the remaining time. Use it next to a Seekbar in any player; for a live stream it shows a "live" badge instead.
//
// Props shown below: player, time / duration / live, mode (total, elapsed, remaining, both, and bind:mode),
// onModeChange, toggle, modes, format, hours, separator, liveBadge (false or your own node), size, motion, labels and
// class.
export function TimeDisplayLab() {
  // A headless player with a 245 second (4:05) track; no <audio> element, so nothing actually plays.
  const player = mediaPlayer({ src: "demo:lab", title: "Ninni" }, { duration: 245 })
  // The display mode (bound to the control) and how many times it changed (onModeChange).
  let $mode = "total"
  let $changes = 0
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      {/* 1. On a player: the display follows its time and duration. bind:mode keeps the chosen mode in $mode, so a click on
          the display (it is a toggle button) cycles the modes and your state hears about it; onModeChange runs on each
          switch. size="lg" is the large type. The play button is here so the time moves. */}
      <PlayButton player={player} size="sm" />
      <span class="lab-player"><TimeDisplay player={player} bind:mode={$mode} onModeChange={() => { $changes = $changes + 1 }} size="lg" /></span>
      <small class="lab-mode">{() => `${$mode} · ${$changes} değişim`}</small>
    </div>
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      {/* 2. Without a player, from plain numbers: time and duration. mode="both" shows elapsed and remaining together,
          and toggle={false} makes it a static readout instead of a button. */}
      <span class="lab-both"><TimeDisplay time={83} duration={245} mode="both" toggle={false} /></span>
      {/* 3. hours always prints the hour part ("0:01:23"), separator replaces the " / " between the two times. */}
      <span class="lab-hours"><TimeDisplay time={83} duration={245} hours separator=" ∕ " size="sm" /></span>
      {/* 4. Make it yours: modes limits the toggle to elapsed and remaining, format writes each time your way (whole
          seconds with "sn", for "saniye"), motion={false} turns off the digit animation, and labels sets the spoken text
          ({0} is the time, {1} the total; "geçti" means "passed") and the toggle button's name ("Değiştir": "Change"). */}
      <span class="lab-format"><TimeDisplay time={83} duration={245} mode="elapsed" modes={["elapsed", "remaining"]}
        format={(s: number) => `${Math.floor(s)} sn`} motion={false} labels={{ elapsed: "{0} geçti, toplam {1}", toggle: "Değiştir" }} /></span>
    </div>
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      {/* 5. A live stream has no end: `live` shows a badge instead of times. A custom liveBadge node replaces the badge
          ("YAYINDA" is "ON AIR"), labels.live sets its spoken name ("Canlı yayın": "Live broadcast"), and
          liveBadge={false} removes it. class adds your own hook for CSS. */}
      <span class="lab-live"><TimeDisplay live /></span>
      <TimeDisplay live liveBadge={<Badge tone="info">YAYINDA</Badge>} labels={{ live: "Canlı yayın" }} />
      <span class="lab-nobadge"><TimeDisplay live liveBadge={false} class="lab-quiet" /></span>
    </div>
    {/* m:theme="night" switches the theme for this subtree only: check the display on a dark background. */}
    <Card m:theme="night">
      <TimeDisplay player={player} mode="remaining" size="lg" />
    </Card>
  </div>
}
