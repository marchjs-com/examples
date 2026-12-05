// FullscreenButtonLab: the full-featured FullscreenButton example; it uses every prop at least once.
//
// Props shown here: target (a function, a selector, and none = the whole page), labels (enter, exit, unsupported),
// icon, exitIcon, unsupported ("disable" and "hide"), onChange, variant and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// FullscreenButtonLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
//
// Helpers without the button: canFullscreen(el) says whether an element can go full screen here, toggleFullscreen(el)
// enters or leaves, fullscreenElement() returns what is full screen now. The Lab prints canFullscreen's answer.
import { FullscreenButton, canFullscreen } from "march/device"
import { Badge } from "march/ui"

export function FullscreenButtonLab() {
  // The board element (for the function target) and a log of onChange calls.
  let $board: HTMLElement | null = null
  let $log = "—"
  return <div class="lab-fs" sx={{ flex: "col", gap: 3 }}>
    {/* 1. target as a function, every label, both icons, a variant and our class.
        - labels.enter / labels.exit: the name (and tooltip) in each state; labels.unsupported: the name where full
          screen cannot work (the button is then disabled; it never fails silently).
        - icon / exitIcon: shown outside / inside full screen.
        - onChange(full): runs when the board enters (true) or leaves (false) full screen, however it happened
          (this button, Escape, F11).
        - variant: the IconButton look ("ghost" default, "secondary", "primary"); class: our class on the button. */}
    <div ref={(el: HTMLElement) => { $board = el }} class="lab-fs-board" sx={{ p: 4, radius: 3 }}
      style={{ position: "relative", minHeight: "8rem", background: "linear-gradient(135deg, var(--m-cat-2), var(--m-cat-5))", display: "grid", placeItems: "center" }}>
      <span style={{ fontSize: "3rem" }} role="img" aria-label="Satranç taşı">♟️</span>
      <div style={{ position: "absolute", insetBlockStart: "8px", insetInlineEnd: "8px" }}>
        <FullscreenButton target={() => $board} class="lab-mine" variant="secondary"
          icon="lucide:scan" exitIcon="lucide:x"
          labels={{ enter: "Panoyu büyüt", exit: "Panoyu küçült", unsupported: "Tam ekran bu çerçevede kapalı" }}
          onChange={(full: boolean) => { $log = full ? "tam ekran" : "sayfada" }} />
      </div>
    </div>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Badge class="lab-log">{() => `Durum: ${$log}`}</Badge>
      {/* canFullscreen: the same check the buttons make, for your own UI. */}
      <Badge>{() => `canFullscreen: ${canFullscreen($board)}`}</Badge>
    </div>
    {/* 2. target as a selector, written before its element: the button looks again once the page is drawn.
        unsupported="disable" is the default, written out here. */}
    <div class="lab-fs-selector" sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
      <FullscreenButton target="#lab-fs-note" unsupported="disable" />
      <div id="lab-fs-note" sx={{ p: 2, radius: 2 }} style={{ background: "var(--m-surface-2)" }}>Not kartı (seçiciyle bulunur)</div>
    </div>
    {/* 3. No target: the whole page. unsupported="hide": where full screen is not available it draws only an empty
        hidden placeholder, for chrome the page can do without. */}
    <div class="lab-fs-hide" sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
      <span sx={{ text: "sm", color: "muted" }}>Tüm sayfa:</span>
      <FullscreenButton unsupported="hide" variant="primary" />
    </div>
  </div>
}
