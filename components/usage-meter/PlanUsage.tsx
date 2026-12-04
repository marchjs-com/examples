import { UsageMeter, type UsageItem, type UsageLevel } from "march/app"
import { Button, Card } from "march/ui"

// The usage section of a SaaS plan page: the real-life use of UsageMeter.
// Several resources go in `items`, each with its own bar; a resource with `parts` becomes one stacked bar with a
// legend (photos · videos · other). Bytes are formatted as bytes, counts shortened (41.2K), seats written in full.
// The upgrade button shows from the warn level on (upgrade="warn"); onLevel fires when a resource changes level, the
// place to send a "you are almost out" e-mail once. resetsAt adds "Resets in 9 days" at the foot.

export function PlanUsage() {
  let $photos = 3.2e9
  let $calls = 41200
  let $alert = ""
  const nextReset = new Date(Date.now() + 9 * 864e5)
  // items is a function: it reads the signals, so the bars glide whenever they change
  const items = (): UsageItem[] => [
    { id: "storage", label: "Depolama", format: "bytes", limit: 10e9, parts: [
      { label: "Fotoğraf", value: $photos, color: "brand-blue" },
      { label: "Video", value: 2.4e9, color: "brand-purple" },
      { label: "Diğer", value: 0.5e9, color: "neutral" },
    ] },
    { id: "api", label: "API çağrıları", used: $calls, limit: 50000, hint: "Saatte en çok 5.000" },
    { id: "seats", label: "Ekip üyeleri", used: 4, limit: 5, format: "number" },
  ]
  return <Card>
    <div sx={{ flex: "col", gap: 3 }}>
      <UsageMeter title="Plan: Ekip" items={items} resetsAt={nextReset} upgrade="warn" showPercent
        onUpgrade={() => { $alert = "Planlar sayfası açılıyor" }}
        onLevel={(level: UsageLevel, item: UsageItem) => { $alert = `${item.label}: ${level === "danger" ? "neredeyse doldu" : level === "warn" ? "dolmak üzere" : "rahat"}` }} />
      <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
        <Button on:click={() => { $photos = $photos + 0.8e9; $calls = $calls + 3000 }}>Biraz daha kullan</Button>
        <Button variant="ghost" on:click={() => { $photos = 3.2e9; $calls = 1200 }}>Yeni ay</Button>
      </div>
      <p sx={{ m: 0, color: "muted" }} aria-live="polite">{() => $alert}</p>
    </div>
  </Card>
}
