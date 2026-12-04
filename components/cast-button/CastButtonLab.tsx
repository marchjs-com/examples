import { CastButton } from "march/video"

// CastButtonLab: every CastButton prop in one place, so you can see what each one changes and copy the line you need.
// Props shown below: player / video, label, icon, hideWhenUnavailable, onState and class.
export function CastButtonLab() {
  // a video element to cast (in an app: your player's); Chrome, Edge and Safari can offer it to a screen
  const v = document.createElement("video")
  v.src = "/media/video.webm"
  return <div sx={{ flex: ["row", "center"], gap: 4, p: 3 }}>
    {/* video: the element; hideWhenUnavailable={false}: drawn (disabled) even while no screen is found */}
    <span class="lab-shown"><CastButton video={v} hideWhenUnavailable={false} label="Ekrana yansıt" class="my-cast" /></span>
    {/* icon: your own icon (any March icon name or node) */}
    <span class="lab-icon"><CastButton video={v} hideWhenUnavailable={false} icon="monitor" label="Monitöre gönder" /></span>
    {/* the default without an element: nothing to cast, nothing drawn */}
    <span class="lab-hidden"><CastButton /></span>
  </div>
}
