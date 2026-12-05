// TeamGridLab: the full-featured TeamGrid example; it uses every prop at least once.
//
// Props shown here: members, team + setTeam (through bind:team), query + setQuery (through bind:query), open +
// setOpen (through bind:open), search, columns, onContact, labels (all, teams, search, open, email, count, none),
// motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// TeamGridLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { TeamGrid, type TeamMember } from "march/company"
import { Segmented, Toggle, Button } from "march/ui"

// Five people in three teams; every field of a member at least once (photo left out: the initials are drawn).
const PEOPLE: TeamMember[] = [
  { id: "ayse", name: "Ayşe Yılmaz", role: "Tasarım lideri", team: "Tasarım", city: "İstanbul", email: "ayse@ornek.test", bio: "Renkleri ve boşlukları sever.", skills: ["Arayüz", "Marka"], links: [{ label: "Portfolyo", href: "/ekip/ayse" }] },
  { id: "mert", name: "Mert Kaya", role: "Geliştirici", team: "Yazılım", city: "Ankara", email: "mert@ornek.test", bio: "Hızlı sayfalar yapar.", skills: ["TypeScript"] },
  { id: "ece", name: "Ece Demir", role: "Geliştirici", team: "Yazılım", city: "İzmir", bio: "Testsiz kod göndermez." },
  { id: "kerem", name: "Kerem Aksoy", role: "Tasarımcı", team: "Tasarım", city: "Bursa", email: "kerem@ornek.test", bio: "İkon çizer, afiş tasarlar.", skills: ["İllüstrasyon"] },
  { id: "selin", name: "Selin Ok", role: "Destek", team: "Destek", city: "Eskişehir", email: "selin@ornek.test" },
]

export function TeamGridLab() {
  // Everything the panel changes, as signals.
  let $team = ""
  let $query = ""
  let $open: string | null = null
  let $columns = 0
  let $search = true
  let $still = false
  let $last = "—"
  return <div class="lab-team-root" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Sütun sayısı" bind:value={$columns}
        options={[{ value: 0, label: "Sığdığı kadar" }, { value: 2, label: "2 sütun" }, { value: 3, label: "3 sütun" }]} />
      <Toggle label="Arama kutusu" bind:value={$search} />
      <Toggle label="Hareketsiz" bind:value={$still} />
      <Button size="sm" variant="ghost" on:click={() => { $open = "kerem" }}>Kerem'in kartını aç</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `ekip: ${$team || "herkes"} · arama: "${$query}" · açık: ${$open ?? "yok"} · son: ${$last}`}</p>
    {/* The props, group by group:
        - members: the people; only id and name are required.
        - bind:team / bind:query / bind:open: the chosen team ("" = everyone), the search text and the open card's id.
        - search: the search box (default: on from nine people). columns: a fixed column count (undefined = fit).
        - onContact: the e-mail button calls it instead of opening a mailto: link.
        - labels: every text; open(name) names each card's button, count(n) is the announced number of people.
        - motion: false / "none" makes the cards jump and the details appear at once; reduced motion does the same.
          The glide is set up when the grid is drawn, so "Hareketsiz" redraws the grid (the block below).
        - class: our class on the root (the tests find the grid by it).
        Keyboard: each card face is a button with aria-expanded; Escape on it closes the open card. */}
    {() => {
      const still = $still
      return <TeamGrid class="lab-team" members={PEOPLE} bind:team={$team} bind:query={$query} bind:open={$open}
        search={() => $search} columns={() => ($columns || undefined)} motion={still ? "none" : true}
        onContact={(m: TeamMember) => { $last = `iletişim: ${m.name}` }}
        labels={{
          all: "Herkes", teams: "Ekipler", search: "Kişi ara", email: "E-posta yaz",
          open: (name: string) => `${name} kartını aç`, count: (n: number) => `${n} kişi`, none: "Kimse bulunamadı.",
        }} />
    }}
  </div>
}
