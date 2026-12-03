import { CaptionSettings, CaptionOverlay } from "march/player"

// CinemaNight: a screen and a settings panel side by side. The panel offers only three settings (size, color, edge),
// and the caption on the screen changes instantly, because both use the same storage key.
// Use this pattern when the settings live apart from the player: no props connect the two components, only the shared
// storageKey, so the panel can even sit on another page and the captions still follow.
// The caption text is Turkish content and stays as it is.
const SCENE = { lang: "tr", cues: [{ start: 0, end: 99, text: "Perde açılıyor, ışıklar sönüyor." }] }

export function CinemaNight() {
  return <div sx={{ flex: ["row", "wrap"], gap: 3 }}>
    {/* The "screen": a dark gradient box. The overlay is positioned inside it, so it needs a relative parent. */}
    <div sx={{ position: "relative", radius: 3, overflow: "hidden" }} style={{ width: "18rem", aspectRatio: "21 / 9", background: "radial-gradient(circle at 50% 30%, #4a2a6a, #07040c 70%)" }}>
      {/* The caption layer. time={1} shows the cue active at second 1 (there is no player here, so the time is fixed).
          storageKey="cinema" reads the viewer's preferences saved under that name. motion={false} skips the entrance
          animation, so the style change is visible at once. */}
      <CaptionOverlay track={SCENE} time={1} storageKey="cinema" motion={false} />
    </div>
    <div style={{ width: "18rem" }}>
      {/* The settings panel writes the same "cinema" key. controls limits it to three settings; preview={false}
          drops the built-in preview, because the screen next to it is the preview. */}
      <CaptionSettings storageKey="cinema" controls={["size", "color", "edge"]} preview={false} />
    </div>
  </div>
}
