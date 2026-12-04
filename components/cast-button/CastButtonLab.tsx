import { CastButton } from "march/video"

// CastButtonLab: every CastButton prop in one place, so you can see what each one changes and copy the line you need.
// Props shown below: player / video, label, icon, hideWhenUnavailable, onState and class.
export function CastButtonLab() {
  return <div sx={{ flex: ["row", "center"], gap: 4, p: 3 }}>
    {/* no element at all and hideWhenUnavailable={false}: the button is drawn (and named by label) */}
    <span class="lab-shown"><CastButton hideWhenUnavailable={false} label="Ekrana yansıt" class="my-cast" /></span>
    {/* icon: your own icon (any March icon name or node) */}
    <span class="lab-icon"><CastButton hideWhenUnavailable={false} icon="monitor" label="Monitöre gönder" /></span>
    {/* the default: hidden where the browser cannot cast this (missing) element */}
    <span class="lab-hidden"><CastButton /></span>
  </div>
}
