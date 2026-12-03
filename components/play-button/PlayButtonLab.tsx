import { PlayButton } from "march/player"
import { mediaPlayer } from "march/av"
import { Button, Card } from "march/ui"
import { animate } from "march/motion"

// PlayButtonLab: every PlayButton prop in one place, so you can see what each one changes and copy the line you need.
// PlayButton is the round play / pause control with a morphing icon and a waiting ring. Use it alone (bound to a
// boolean) or with a player; around it you build any transport you like.
//
// Props shown below: player, playing (bind), waiting, onToggle, variant (solid, soft, ghost, glass), size (sm, md, lg,
// xl), shape, color, playIcon / pauseIcon, ring (false, your own node), motion ("morph", "fade", false, your own
// function), labels, disabled, class.
export function PlayButtonLab() {
  // A player for a 180-second demo track. Buttons with `player` read its state and call play / pause on it.
  const player = mediaPlayer({ src: "demo:lab", title: "Üsküdar'a Gider İken" }, { duration: 180 })
  // Reactive state: $on is the shared play flag that all the bound buttons flip together; $waiting shows the loading
  // ring; $presses counts presses of the player-bound button.
  let $on = false
  let $waiting = false
  let $presses = 0
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap", "center"], gap: 3 }}>
      {/* 1. Bound to a player: pressing plays or pauses it, the accessible name switches between the two labels, and
          aria-pressed follows the player. onToggle runs on every press (here it counts them). */}
      <span class="lab-player"><PlayButton player={player} size="lg" labels={{ play: "Çal", pause: "Durdur" }} onToggle={() => { $presses = $presses + 1 }} /></span>
      {/* 2. No player: bind:playing links the button to $on, so every button bound to it moves together. `waiting`
          draws the loading ring around the button; color tints the soft variant with a theme token. */}
      <span class="lab-bound"><PlayButton bind:playing={$on} waiting={$waiting} size="md" variant="soft" color="brand-purple" /></span>
      {/* Toggles the waiting flag (the Turkish text means "pretend it is loading"). */}
      <Button class="lab-wait" size="sm" variant="ghost" on:click={() => { $waiting = !$waiting }}>Yükleniyor gibi yap</Button>
      <small class="lab-count">{() => `${$presses} basış`}</small>
    </div>
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      {/* 3. Every variant, then every size with shape="square": all bound to the same $on, so one press flips all. */}
      {(["solid", "soft", "ghost"] as const).map((variant) => <PlayButton bind:playing={$on} variant={variant} />)}
      {(["sm", "md", "lg", "xl"] as const).map((size) => <PlayButton bind:playing={$on} size={size} shape="square" />)}
    </div>
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      {/* 4. Make it yours: playIcon / pauseIcon replace the drawn icons with your nodes, motion="fade" cross-fades
          them instead of morphing, and labels set the accessible names. */}
      <span class="lab-own"><PlayButton bind:playing={$on} playIcon={<span>▶</span>} pauseIcon={<span>⏸</span>} motion="fade" labels={{ play: "Başlat", pause: "Bekle" }} /></span>
      {/* motion={false}: no animation at all; ring={false}: no waiting ring even while waiting. */}
      <PlayButton bind:playing={$on} motion={false} ring={false} waiting={$waiting} />
      {/* ring={node}: your own node replaces the waiting ring. */}
      <PlayButton bind:playing={$on} waiting={$waiting} ring={<span class="lab-ring">⏳</span>} />
      {/* motion as a function: you animate the icon yourself with the motion engine (here a 400 ms spin). */}
      <PlayButton bind:playing={$on} motion={(el: Element) => animate(el, [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }], { duration: 400, easing: "out" })} class="lab-spin" />
      {/* disabled: greyed out, not focusable by click, cannot be pressed. */}
      <span class="lab-off"><PlayButton disabled /></span>
    </div>
    {/* m:theme="night" switches the theme for this subtree only; variant="glass" is a frosted button made for dark or
        photo backgrounds, so this is where to check it. */}
    <Card m:theme="night">
      <div sx={{ flex: ["row", "center"], gap: 2 }}>
        <PlayButton player={player} variant="glass" size="xl" />
        <span>Koyu zeminde cam düğme</span>
      </div>
    </Card>
  </div>
}
