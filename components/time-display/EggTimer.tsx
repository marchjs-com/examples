import { PlayButton, TimeDisplay } from "march/player"
import { mediaPlayer } from "march/av"
import { Button } from "march/ui"

// EggTimer: an egg timer built from a player, a time display and a play button.
// Soft-boiled takes 3 minutes, medium 6 and hard 9. The remaining time is shown large; a click on it switches to the
// elapsed time. A timer is just a media player without any media: its "duration" is the cooking time.
// Use this pattern for countdowns, where TimeDisplay mode="remaining" does the work.
// KINDS: the egg kinds ("ad" is the name, "dk" the minutes).
const KINDS = [{ ad: "Rafadan", dk: 3 }, { ad: "Kayısı", dk: 6 }, { ad: "Katı", dk: 9 }]

export function EggTimer() {
  // A headless player used as a timer: 6 minutes to start with.
  const timer = mediaPlayer({ src: "timer:egg", title: "Yumurta" }, { duration: 6 * 60 })
  // The chosen egg kind; it only styles the buttons.
  let $kind = "Kayısı"
  // Switching kind loads a new "track" with that cooking time, which also resets the timer.
  const choose = (k: typeof KINDS[number]) => { $kind = k.ad; timer.load({ src: `timer:${k.ad}`, title: k.ad, duration: k.dk * 60 }) }
  return <div sx={{ flex: ["col", "center"], gap: 3 }}>
    <div sx={{ flex: ["row", "center"], gap: 1 }}>
      {/* One toggle button per egg kind. variant and pressed both read $kind, so the chosen one is filled and announced
          as pressed. */}
      {KINDS.map((k) => <Button size="sm" variant={() => ($kind === k.ad ? "primary" : "ghost")} pressed={() => $kind === k.ad}
        on:click={() => choose(k)}>🥚 {k.ad} · {k.dk} dk</Button>)}
    </div>
    {/* The big countdown: mode="remaining" starts on the time left, modes limits the toggle to remaining and elapsed. */}
    <TimeDisplay player={timer} mode="remaining" modes={["remaining", "elapsed"]} size="lg" />
    {/* Start and pause the timer; color tints the button. */}
    <PlayButton player={timer} size="lg" color="brand-orange" />
  </div>
}
