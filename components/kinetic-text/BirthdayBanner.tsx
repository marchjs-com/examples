// BirthdayBanner: a creative, simple KineticText. A birthday banner whose letters hop in one by one, again and again.
//
// What it shows and why: a greeting is the classic place for moving type: it is short and it is the whole point of the
// page. `effect="letters"` lifts each letter in, `loop` keeps the banner alive (in, hold, out, again), and the
// "Bir daha!" button bumps a counter that is passed to `play`, which replays the entrance on demand.
// With reduced motion (or motion={false}) the greeting is simply there, readable, and the loop stops.
import { Button } from "march/ui"
import { KineticText } from "march/text"

export function BirthdayBanner() {
  // A counter: every change of the value given to `play` replays the animation.
  let $again = 0
  // The name in the greeting. A new text plays again by itself, no counter needed.
  let $name = "Ayşe"
  return <div sx={{ flex: "col", gap: 3, p: 4 }}>
    {/* - as="h2": the moving text is a real heading for screen readers and the page outline. While the letters move,
          a visually hidden copy of the whole sentence is what assistive tech reads, never letter by letter.
        - text: an accessor, so changing the name replays it.
        - effect="letters": letter by letter, each one rising into place (march/motion/text `rise`).
        - trigger="mount": starts at once instead of waiting until it scrolls into view (the default "visible").
        - loop={2500}: hold the finished greeting for 2.5 s, play it out, play it in again.
        - stagger: the gap between two letters in ms; easing "spring" gives each letter a small bounce.
        - play: the counter above; each click replays the entrance. */}
    <KineticText as="h2" text={() => `İyi ki doğdun ${$name}! 🎂`} effect="letters" trigger="mount"
      loop={2500} stagger={45} easing="spring" play={() => $again} />
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $again++}>Bir daha!</Button>
      <Button size="sm" variant="ghost" on:click={() => $name = $name === "Ayşe" ? "Mert" : "Ayşe"}>İsmi değiştir</Button>
    </div>
  </div>
}
