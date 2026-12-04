// OneHandedLab: the full-featured OneHanded example; it uses every prop at least once.
//
// Props shown here: active (bind:active), onActiveChange, offset, side, narrow, swipe, handle, button, icon, guide,
// zone, threshold, disabled, labels, motion, class and content (children).
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// OneHandedLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { OneHanded } from "march/touch"
import { arrowDown } from "march/icons"

export function OneHandedLab() {
  // One signal per thing the controls change: the mode itself (two-way bound below), how often it changed, whether
  // the thumb-zone guide is drawn, whether the triggers are locked, and which side the app narrows toward.
  let $on = false
  let $changes = 0
  let $guide = false
  let $locked = false
  let $side = "left"
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* The controls: turn the mode on / off from outside, show the guide, lock the triggers (`disabled`), flip the
        side. Each button only changes a signal; the component reads those signals through accessors below. */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $on = !$on}>{() => ($on ? "Kapat" : "Aç")}</Button>
      <Button size="sm" on:click={() => $guide = !$guide}>{() => ($guide ? "Kılavuzu gizle" : "Kılavuzu göster")}</Button>
      <Button size="sm" on:click={() => $locked = !$locked}>{() => ($locked ? "Kilidi aç" : "Kilitle")}</Button>
      <Button size="sm" on:click={() => $side = $side === "left" ? "right" : "left"}>{() => `Taraf: ${$side === "left" ? "sol" : "sağ"}`}</Button>
    </div>
    {/* The visible output of the bound mode and of onActiveChange's counter. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `Durum: ${$on ? "açık" : "kapalı"} · değişim: ${$changes}`}</p>
    {/* OneHanded treats its element as the screen, so it needs a parent with a height (a phone's height in a real app).
        The props, group by group:
        - bind:active / onActiveChange: two-way mode state; the callback runs after every trigger.
        - offset: how far the app slides down; a number above 1 means px (160 px), up to 1 a fraction of the height.
        - side: narrows the app toward the thumb; an accessor here, so the Lab's button can switch it.
        - narrow: the narrowed app's scale (0.6 to 1).
        - swipe / zone / threshold: a swipe down on the bottom edge strip turns the mode on; the strip is 36 px high and
          the swipe must travel 20 px (a quick flick also counts).
        - handle: the handle that a double tap (or Enter / Space) toggles. button / icon: the floating toggle button
          and its icon.
        - guide: the thumb-zone heat map (easy, ok, hard reach); an accessor. disabled: the triggers do nothing; an
          accessor, so it follows the lock button.
        - labels: every text (announcements, button, handle, back area, hint and the three zone names).
        - motion: the slide's duration in ms and its easing; `false` would snap.
        - class: our own class, also used by the tests. */}
    <div style={{ height: "360px" }}>
      <OneHanded class="lab-oh" bind:active={$on} onActiveChange={() => $changes++}
        offset={160} side={() => $side as "left"} narrow={0.82} swipe handle button icon={arrowDown}
        guide={() => $guide} zone={36} threshold={20} disabled={() => $locked}
        labels={{ on: "Erişim modu açık", off: "Erişim modu kapalı", toggle: "Erişim modu", handle: "Erişim tutamağı", back: "Tam ekran", hint: "Geri dön", easy: "Rahat", ok: "İdare eder", hard: "Uzak" }}
        motion={{ duration: 300, easing: "spring" }}>
        <div sx={{ flex: "col", gap: 2, p: 3 }}>
          {Array.from({ length: 10 }, (_, i) => <p sx={{ p: 1 }}>{`Satır ${i + 1}`}</p>)}
        </div>
      </OneHanded>
    </div>
  </div>
}
