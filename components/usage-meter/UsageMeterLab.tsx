import { UsageMeter, formatUsage, type UsageLevel, type UsageItem } from "march/app"
import { Button, Badge } from "march/ui"
import { database } from "march/icons"

// UsageMeterLab: every UsageMeter prop in one place, the full-featured reference example.
// Props used: items, label, used, limit, parts, icon, title, format ("bytes", "count", "number" and a function),
// thresholds, variant (bar, ring), size, showPercent, legend, remaining, resetsAt, onUpgrade, upgrade, onLevel, color,
// labels (of, left, over, unlimited, resets, warn, danger, full, upgrade), badge (false and our own), motion (false
// and { stiffness, damping, badge }), class. Helper: formatUsage (the text of an amount in a format).
// Use it to look up a prop and as the fixture UsageMeterLab.test.tsx checks (the lab-… classes are its hooks).

export function UsageMeterLab() {
  let $used = 60
  let $levels: string[] = []
  let $upgrades = 0
  const items = (): UsageItem[] => [
    { id: "a", label: "Disk", used: 7.5e9, limit: 10e9, format: "bytes", icon: database },
    { id: "b", label: "Unlimited", used: 1234, limit: null },
    { id: "c", label: "Over", used: 12, limit: 10, format: "number" },
  ]
  return <div sx={{ flex: "col", gap: 4 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button class="lab-more" size="sm" on:click={() => { $used = $used + 20 }}>+20</Button>
      <Badge class="lab-levels">{() => $levels.join(", ") || "—"}</Badge>
      <Badge class="lab-upgrades">{() => `upgrades: ${$upgrades}`}</Badge>
      <Badge class="lab-format">{formatUsage(1.5e9, "bytes")}</Badge>
    </div>

    {/* .lab-one: one resource (label, used, limit), our thresholds [50, 80], the percent, our labels, the upgrade
        button from the warn level on, onLevel, a colour token. format "number". motion={false}: the bar jumps to new
        values (the level follows the drawn value, so the tests read it at once). */}
    <UsageMeter class="lab-one" label="Credits" used={() => $used} limit={100} format="number" thresholds={[50, 80]} showPercent
      upgrade="warn" onUpgrade={() => { $upgrades = $upgrades + 1 }} color="brand-green" size="lg"
      onLevel={(level: UsageLevel) => { $levels = [...$levels, level] }}
      labels={{ left: (x: string) => `${x} credits left`, warn: "Running low", danger: "Almost gone", full: "All used", upgrade: "Buy credits", of: (u: string, l: string) => `${u}/${l}` }}
      motion={false} />

    {/* .lab-many: several items with a title, one unlimited and one over its limit (`over` wording), our own badge
        drawing, no remaining line, resetsAt as an ISO text. motion={false} jumps to new values. */}
    <UsageMeter class="lab-many" title="Many resources" items={items} remaining resetsAt="2030-01-01T00:00:00Z" upgrade={false}
      labels={{ unlimited: "No limit", over: (x: string) => `${x} too many`, resets: (when: string) => `Fresh again ${when}` }}
      badge={(level: UsageLevel) => <span class="lab-badge">{level}</span>} motion={false} />

    {/* .lab-parts: a stacked bar with a legend and a slower spring (motion: stiffness, damping, the badge pop);
        .lab-ring: rings, small, our format function, no badge. */}
    <UsageMeter class="lab-parts" label="Photos and videos" limit={100} legend parts={[{ label: "Photos", value: 30 }, { label: "Videos", value: 25, color: "brand-purple" }]} upgrade={false}
      motion={{ stiffness: 80, damping: 18, badge: true }} />
    <UsageMeter class="lab-ring" variant="ring" size="sm" label="Tokens" used={150000} limit={200000} format={(n: number) => `${Math.round(n / 1000)}k`} badge={false} remaining={false} upgrade={false} />
  </div>
}
