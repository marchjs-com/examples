// ScoreboardLab: the full-featured Scoreboard example; it uses every prop at least once.
//
// Props shown here: home, away, score, status, minute, added, start, period, kickoff, scorers, stats, size, labels
// (live, halftime, finished, upcoming, postponed, score, stats), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// ScoreboardLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Scoreboard, type MatchStatus, type Scorer, type MatchStat } from "march/sports"
import { Segmented, Toggle, Button } from "march/ui"

const HOME = { id: "asl", name: "Aslanlar", short: "ASL", color: "brand-gold" }
const AWAY = { id: "kar", name: "Kartallar", short: "KRT", color: "brand-blue" }

const STATS: MatchStat[] = [
  { label: "Topla oynama", home: 61, away: 39, unit: "%" },
  { label: "Şut", home: 11, away: 6 },
  { label: "Faul", home: 9, away: 13 },
]

// The running clock (start) counts from a kick-off 23 minutes before the Lab opened.
const KICKOFF_AT = Date.now() - 23 * 60000

export function ScoreboardLab() {
  // Everything the panel changes, as signals.
  let $score: [number, number] = [2, 1]
  let $status: MatchStatus = "live"
  let $minute = 67
  let $scorers: Scorer[] = [
    { side: "home", player: "Kaan", minute: 14 },
    { side: "away", player: "Deniz", minute: 40, note: "pen." },
    { side: "home", player: "Barış", minute: 58 },
  ]
  let $small = false
  let $stats = true
  let $clock = false
  let $still = false
  // A goal for one side: the number rolls, that side flashes, a scorer appears.
  const goal = (side: "home" | "away") => {
    $score = side === "home" ? [$score[0] + 1, $score[1]] : [$score[0], $score[1] + 1]
    $scorers = [...$scorers, { side, player: side === "home" ? "Yedek oyuncu" : "Konuk forvet", minute: $minute }]
  }
  return <div class="lab-sb" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Durum" bind:value={$status} options={[
        { value: "live", label: "Sürüyor" }, { value: "halftime", label: "Devre arası" }, { value: "finished", label: "Bitti" },
        { value: "upcoming", label: "Başlamadı" }, { value: "postponed", label: "Ertelenmiş" },
      ]} />
      <Button size="sm" on:click={() => goal("home")}>Ev sahibi golü</Button>
      <Button size="sm" on:click={() => goal("away")}>Deplasman golü</Button>
      <Button size="sm" variant="ghost" on:click={() => { $minute = Math.min(90, $minute + 5) }}>+5 dakika</Button>
    </div>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Toggle label="Tek satır" bind:value={$small} />
      <Toggle label="İstatistik" bind:value={$stats} />
      <Toggle label="Saat işlesin" bind:value={$clock} />
      <Toggle label="Hareketsiz" bind:value={$still} />
    </div>
    {/* The props, group by group:
        - home / away: a name or { id, name, short, color, logo }. score: [home, away].
        - status: "live" (default), "halftime", "finished", "upcoming" (shows kickoff and "vs"), "postponed".
        - minute / added: "67' +2". start: a kick-off instant (epoch ms); while live the clock runs from it instead.
        - period: our text next to the clock. kickoff: the time shown before the match.
        - scorers: { side, player, minute, note } under each side. stats: { label, home, away, unit } bars.
        - size: "md" or "sm" (one line, no scorers or stats).
        - labels: live, halftime, finished, postponed (both the badge and the clock use them), upcoming, stats (the
          list's name) and score(home, hs, away, as) (the spoken score).
        - motion: false / "none": digits change at once, no flash, no pulse; reduced motion does the same.
        - class: our class on the root.
        Whether the clock ticks is decided when the board is drawn (start set or not), so the block below redraws the
        board when "Saat işlesin" changes; every other prop is live. */}
    {() => {
      const clock = $clock
      return <Scoreboard class="lab-sb-board" home={HOME} away={AWAY} score={() => $score} status={() => $status}
        minute={() => $minute} added={2} start={clock ? KICKOFF_AT : undefined} period="2. yarı" kickoff="20:45"
        scorers={() => $scorers} stats={() => ($stats ? STATS : [])} size={() => ($small ? "sm" : "md")}
        motion={() => ($still ? "none" : true)}
        labels={{
          live: "Canlı", halftime: "Devre arası", finished: "MS", upcoming: "Yakında", postponed: "Ertelendi",
          score: (h: string, hs: number, a: string, as: number) => `${h} ${hs} – ${as} ${a}`, stats: "İstatistikler",
        }} />
    }}
  </div>
}
