// MatchTimelineLab: the full-featured MatchTimeline example; it uses every prop at least once.
//
// Props shown here: events, home, away, length, order + setOrder (through bind:order), filter + setFilter (through
// bind:filter), controls, strip, labels (label, strip, filter, all, goals, cards, newest, oldest, type, assist, off),
// motion and class. runningScore() is used for our own score line.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// MatchTimelineLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { MatchTimeline, runningScore, type MatchEvent } from "march/sports"
import { Segmented, Toggle, Button } from "march/ui"

// Every event type once: three goals (one own goal, one penalty), three cards, a substitution, a VAR check, a missed
// penalty, a big chance and two notes in the middle. Ids keep each row's identity when the list changes.
const EVENTS: MatchEvent[] = [
  { id: "n1", minute: 1, type: "note", detail: "Başlama düdüğü" },
  { id: "g1", minute: 12, type: "goal", side: "home", player: "Demir", detail: "Şahin" },
  { id: "y1", minute: 27, type: "yellow", side: "away", player: "Kaya" },
  { id: "g2", minute: 38, type: "own-goal", side: "away", player: "Aydın" },
  { id: "n2", minute: 45, added: 2, type: "note", detail: "İlk yarı sonu" },
  { id: "g3", minute: 52, type: "penalty", side: "away", player: "Yıldız" },
  { id: "s1", minute: 61, type: "sub", side: "away", player: "Çelik", detail: "Kaya" },
  { id: "v1", minute: 70, type: "var", side: "home", detail: "Ofsayt kontrolü" },
  { id: "y2", minute: 77, type: "second-yellow", side: "away", player: "Arslan" },
  { id: "m1", minute: 84, type: "missed-penalty", side: "home", player: "Demir" },
  { id: "c1", minute: 88, type: "chance", side: "away", player: "Koç" },
  { id: "r1", minute: 90, added: 3, type: "red", side: "home", player: "Polat" },
]

type Filter = "all" | "goals" | "cards"
type Order = "asc" | "desc"

export function MatchTimelineLab() {
  // Everything the panel changes, as signals.
  let $events: MatchEvent[] = EVENTS
  let $filter: Filter = "all"
  let $order: Order = "desc"
  let $length = 90
  let $strip = true
  let $controls = true
  let $still = false
  let $late = 0
  // runningScore: the same score the goal rows show; its last entry is the current score.
  const score = (): string => {
    const all = [...runningScore($events).values()]
    const s = all[all.length - 1] ?? [0, 0]
    return `${s[0]}–${s[1]}`
  }
  return <div class="lab-mtl-root" sx={{ flex: "col", gap: 3 }}>
    {/* The panel. The switches inside the timeline (controls) and our own buttons write the same signals, because
        filter and order are bound (bind:filter, bind:order). */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Maç süresi" bind:value={$length}
        options={[{ value: 90, label: "90 dk" }, { value: 120, label: "120 dk (uzatma)" }]} />
      <Toggle label="Şerit" bind:value={$strip} />
      <Toggle label="Anahtarlar" bind:value={$controls} />
      <Toggle label="Hareketsiz" bind:value={$still} />
      <Button size="sm" variant="ghost" on:click={() => { $filter = "cards" }}>Yalnız kartları göster</Button>
      <Button size="sm" variant="ghost" on:click={() => {
        $late = $late + 1
        $events = [...$events, { id: `late-${$late}`, minute: 90, added: 3 + $late, type: "goal", side: "home", player: "Şahin", detail: "Demir" }]
      }}>Son dakika golü ekle</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Skor: ${score()} · süzgeç: ${$filter} · sıra: ${$order} · olay: ${$events.length}`}</p>
    {/* The props, group by group:
        - events: the list (any order; the component sorts by minute + added time).
        - home / away: Team objects; color is a theme token, short the crest's letters (a plain string works too).
        - length: the strip's length in minutes (120 with extra time); a mark past it sits at the end.
        - bind:order / bind:filter: "desc" | "asc" and "all" | "goals" | "cards", written back by the switches.
        - controls / strip: the switches row and the strip across the top (both default true).
        - labels: every text; type renames each event type, assist and off are functions of a name.
        - motion: false / "none" stops the slide-in of new events; reduced motion does the same by itself. The
          slide-in is set up when the timeline is drawn, so "Hareketsiz" redraws it (the block below).
        - class: our class on the root (the tests find the timeline by it).
        Keyboard: the switches are radio groups (arrow keys); the events are a plain ordered list. */}
    {() => {
      const still = $still
      return <MatchTimeline class="lab-mtl" events={() => $events}
        home={{ id: "asl", name: "Aslanlar", short: "ASL", color: "brand-orange" }}
        away={{ id: "krt", name: "Kartallar", short: "KRT", color: "brand-blue" }}
        length={() => $length} bind:order={$order} bind:filter={$filter}
        controls={() => $controls} strip={() => $strip} motion={still ? "none" : true}
        labels={{
          label: "Laboratuvar maçı", strip: "Goller ve kartlar şeridi", filter: "Göster", all: "Tümü", goals: "Goller", cards: "Kartlar",
          newest: "Yeniden eskiye", oldest: "Eskiden yeniye",
          type: {
            goal: "Gol", "own-goal": "Kendi kalesine", penalty: "Penaltı golü", "missed-penalty": "Kaçan penaltı", yellow: "Sarı kart",
            "second-yellow": "İkinci sarı", red: "Kırmızı kart", sub: "Oyuncu değişikliği", var: "VAR incelemesi", chance: "Net pozisyon", note: "Not",
          },
          assist: (name: string) => `asist: ${name}`,
          off: (name: string) => `çıkan: ${name}`,
        }} />
    }}
    <Button size="sm" variant="ghost" on:click={() => { $events = EVENTS; $filter = "all"; $order = "desc"; $late = 0 }}>Maçı sıfırla</Button>
  </div>
}
