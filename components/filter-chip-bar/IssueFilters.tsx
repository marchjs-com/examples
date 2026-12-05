// IssueFilters: a real-life FilterChipBar. The filter row above an issue tracker: status, owner, priority and labels,
// many of them, with icons and counts; applied filters can be removed one by one and move to the front.
//
// What it shows and why: a tracker has more filters than fit on a phone, so `overflow="menu"` keeps the first four in
// the row and puts the rest into a "+N" menu (selected ones always stay visible). `removable` gives every applied
// filter a × and `selectedFirst` slides it to the front, so the row reads "what is applied" first. "Clear all"
// appears by itself while something is on. onChange reports every change: here it feeds a status line.
// Keyboard: Tab reaches the row once, arrows move, Space toggles, Delete or Backspace removes an applied filter.
import { FilterChipBar } from "march/workspace"
import { alertCircle, user, flag, clock, checkCircle, tag } from "march/icons"

// Each filter: value, label, an icon from march/icons, a count from the server, a colour tone for the urgent one.
const FILTERS = [
  { value: "open", label: "Açık", icon: alertCircle, count: 128 },
  { value: "mine", label: "Bana atanan", icon: user, count: 9 },
  { value: "urgent", label: "Acil", icon: flag, count: 4, tone: "danger" as const },
  { value: "waiting", label: "Yanıt bekleyen", icon: clock, count: 17 },
  { value: "closed", label: "Kapalı", icon: checkCircle, count: 2310, tone: "success" as const },
  { value: "bug", label: "Hata", icon: tag, count: 61 },
  { value: "feature", label: "Özellik", icon: tag, count: 44 },
  { value: "docs", label: "Belgeler", icon: tag, count: 12 },
]

export function IssueFilters() {
  let $filters: string[] = ["open", "mine"]
  let $said = ""
  return <div sx={{ flex: "col", gap: 2, p: 4 }}>
    {/* overflow="menu" + max={4}: four chips stay in the row, the rest open from "+N".
        removable + selectedFirst: applied filters get a × and slide to the front (they glide there). */}
    <FilterChipBar bind:value={$filters} options={FILTERS} overflow="menu" max={4} removable selectedFirst
      onChange={(v) => { $said = v.length ? `${v.length} filtre uygulandı` : "Filtre yok" }} />
    {/* A status line from onChange: a real app would reload its list here. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => $said || "Açık ve bana atanan işler"}</p>
  </div>
}
