import { AgeBadge } from "march/video"

// AgeBadgeLab: every AgeBadge prop in one place, so you can see what each one changes and copy the line you need.
// Props shown below: rating, system, descriptors, variant, size, locked, label, labels, tone and class.
export function AgeBadgeLab() {
  return <div sx={{ flex: ["row", "center"], gap: 3, p: 3 }}>
    {/* label: the spoken name ("Rated 13+" by default); descriptors follow it after a colon */}
    <span class="lab-said"><AgeBadge rating="13+" label="13 yaş ve üstü" descriptors={["dil"]} /></span>
    {/* tone: your own tone instead of the rating's; size sm; own class */}
    <span class="lab-tone"><AgeBadge rating="X" tone="info" size="sm" class="my-age" /></span>
    {/* locked with the default text */}
    <span class="lab-locked"><AgeBadge rating="18+" locked variant="solid" /></span>
  </div>
}
