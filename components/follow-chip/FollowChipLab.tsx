import { FollowChip, scrollFollower } from "march/player"
import { Button } from "march/ui"
import { star } from "march/icons"

// FollowChipLab: every FollowChip prop in one place, so you can see what each one changes and copy the line you need.
// FollowChip is the small floating "back to now" button that appears when a view that should follow something (the
// newest chat message, the current lyric line, a live position) has been left behind. Use it together with
// scrollFollower, which does the following and tells you when the user has scrolled away.
//
// Props shown below: show, direction, onClick, label, icon (your own, or false), tone, placement, motion, class;
// and scrollFollower: align, current, quiet, resume, spring, with following(), away(), follow(), back(), pause(),
// mark().
export function FollowChipLab() {
  // Reactive state: whether the first chip is shown, which way its arrow points, and how often it was pressed.
  let $shown = true
  let $dir: "up" | "down" = "down"
  let $presses = 0
  // A scrolling list of 30 rows ("satır" = "row"), made as a real element because scrollFollower needs the node.
  const list = <div class="lab-list" style={{ height: "8rem", overflow: "auto" }}>{Array.from({ length: 30 }, (_, i) => <div>{i + 1}. satır</div>)}</div> as HTMLElement
  // scrollFollower keeps `list` scrolled to the element `current` returns.
  // - align: where in the view that element rests (0 top, 0.5 middle, 1 bottom); here near the top.
  // - quiet: a function that says when the follower may move the view (always here, it returns true).
  // - resume: after the user scrolls away, wait this many milliseconds before following again.
  // - spring: the physics of the scroll animation (stiffness and damping).
  // - current: the element to follow (here the 11th row).
  const f = scrollFollower(list, { align: 0.3, quiet: () => true, resume: 4000, spring: { stiffness: 120, damping: 20 }, current: () => list.children[10] as HTMLElement })
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* Show / hide the first chip. ("Göster / gizle" = "show / hide".) */}
      <Button class="lab-toggle" size="sm" on:click={() => { $shown = !$shown }}>Göster / gizle</Button>
      {/* Flip the arrow direction of the first chip. ("Yön" = "direction".) */}
      <Button class="lab-dir" size="sm" variant="ghost" on:click={() => { $dir = $dir === "down" ? "up" : "down" }}>Yön: {$dir}</Button>
      {/* f.pause() makes the follower stop following, as if the user had scrolled away. ("Duraklat" = "pause".) */}
      <Button class="lab-pause" size="sm" variant="ghost" on:click={() => f.pause()}>Duraklat</Button>
      {/* The counters: presses of the first chip, and whether the follower is following ("izliyor: evet / hayır" =
          "following: yes / no"; "basış" = "presses"). */}
      <span class="lab-count">{$presses} basış · izliyor: {() => (f.following() ? "evet" : "hayır")}</span>
    </div>
    {/* 1. The basic chip: show is a plain boolean here, direction sets which way the arrow points, onClick runs when
        pressed. label is the text: left out, the chip says "Back to now" in the page language, so a Turkish app gives its own
        ("Şimdiye dön"). With no icon it uses a default arrow.
        The wrapper is position: relative with a fixed height, because the chip floats inside its nearest such box. */}
    <div class="lab-a" style={{ position: "relative", height: "5rem" }}>
      <FollowChip show={$shown} direction={$dir} onClick={() => { $presses++ }} label="Şimdiye dön" />
    </div>
    <div class="lab-b" sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* 2. Your own text, icon and tone: label replaces the text ("Canlıya dön" = "back to live"), icon takes any icon
          from march/icons, tone="success" colors the chip green, motion={false} switches the animation off.
          placement="inline" draws it in the normal flow instead of floating over the content. */}
      <FollowChip show placement="inline" label="Canlıya dön" icon={star} tone="success" motion={false} class="lab-own" />
      {/* 3. icon={false} removes the arrow entirely ("Oka gerek yok" = "no arrow needed"); tone="neutral" is the
          quiet gray variant. */}
      <FollowChip show placement="inline" label="Oka gerek yok" icon={false} tone="neutral" />
    </div>
    <div style={{ position: "relative" }}>
      {list}
      {/* 4. The real pairing with scrollFollower. show is a function: the chip appears exactly when the follower stops
          following. direction={f.away} is also a function: it points toward where the followed element is relative
          to the view (up or down). onClick calls f.back() to scroll back and resume, and f.mark() to record the new
          position as the place to return to. placement="top" pins the chip to the top edge of the list. */}
      <FollowChip class="lab-follow" show={() => !f.following()} direction={f.away} onClick={() => { f.back(); f.mark() }} placement="top" label="Şimdiye dön" />
    </div>
  </div>
}
