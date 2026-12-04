import { CastButton } from "march/video"

// CastStatus: CastButton next to your own <video> element (no March player), always shown, with the connection state
// reported by onState: "connecting" while the browser connects, "connected" while the TV plays it.
// Use this pattern when the video element is yours and you want to show the cast state elsewhere.
export function CastStatus() {
  let video: HTMLVideoElement | null = null
  let $state = "bağlı değil"
  return <div sx={{ flex: "col", gap: 2 }}>
    <video ref={(el: HTMLVideoElement) => { video = el }} src="/media/hadi-waves.webm" muted loop autoplay playsinline style={{ width: "100%", borderRadius: "1rem" }} />
    <div sx={{ flex: ["row", "center"], gap: 2 }}>
      {/* video: the element as a function. hideWhenUnavailable={false}: shown (disabled) even where casting is impossible. */}
      <CastButton video={() => video} hideWhenUnavailable={false} label="Televizyona gönder"
        onState={(s) => { $state = s === "connected" ? "bağlı" : s === "connecting" ? "bağlanıyor" : "bağlı değil" }} />
      <span>{() => `Yansıtma: ${$state}`}</span>
    </div>
  </div>
}
