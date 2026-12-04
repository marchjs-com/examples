import { Countdown } from "march/time"
import { Button } from "march/ui"

// A tea timer: the smallest useful Countdown. The pot goes on the stove and three minutes later the tea is ready.
// It shows the "roll" look (only the digits that change roll, like an odometer) and the built-in end state: when the
// time comes, the digits give way to the `ended` text with a short glow.
// Use a small countdown like this for any short kitchen-style timer: eggs, a face mask, a power nap.

export function TeaTimer() {
  // The target is a signal: writing a new moment restarts the countdown, no reset method needed.
  // `to` takes epoch ms here; an ISO string with an offset or a Date work the same way.
  let $to = Date.now() + 3 * 60e3
  // Countdown props:
  // - variant="roll": rolling digits (the default "flip" draws split-flap cards, "ring" one ring per unit, "plain" text).
  // - size="xl": big digits; the unit words are hidden with showLabels={false} because "03:00" says enough here.
  // - units={["minutes", "seconds"]}: only two units. A unit you leave out is not lost: its time moves into the next
  //   smaller unit, so 1 h 5 min would read "65:00".
  // - labels.name: the accessible name of the timer (screen readers hear "Çayın demlenmesine: 2 dakika, 59 saniye");
  //   labels.ended: the text shown and announced when the time comes.
  // Motion: no `motion` prop, so the digits roll and the end state springs in with a glow. motion={false} swaps the
  // digits at once and skips the celebration; reduced motion is honoured automatically.
  // Accessibility: the root is role="timer"; a polite live region speaks once a minute, never every second.
  return <div sx={{ flex: ["col", "center"], gap: 3 }}>
    <Countdown to={$to} variant="roll" size="xl" units={["minutes", "seconds"]} showLabels={false}
      labels={{ name: "Çayın demlenmesine", ended: "Çay hazır ☕" }} />
    {/* A new pot: just move the target. The end state goes away by itself because the time left is above zero again. */}
    <Button size="sm" variant="ghost" on:click={() => { $to = Date.now() + 3 * 60e3 }}>Yeni demlik</Button>
  </div>
}
