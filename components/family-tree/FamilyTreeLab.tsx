// FamilyTreeLab: the full-featured FamilyTree example; it uses every prop at least once.
//
// Props shown here: data, selected (bind:selected), onSelect, focus, person, cardSize, counts, controls, labels,
// motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// FamilyTreeLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { FamilyTree, type FamilyPerson } from "march/workspace"
import { Button, Avatar } from "march/ui"

const TREE: FamilyPerson = { id: "omer", name: "Ömer Ak", born: 1950, partners: [{ id: "nur", name: "Nur Ak", born: 1952 }], children: [
  { id: "kaan", name: "Kaan Ak", born: 1978, children: [{ id: "ela", name: "Ela Ak", born: 2008 }] },
  { id: "sema", name: "Sema Ak", born: 1981, color: "cat-4" },
] }

export function FamilyTreeLab() {
  // One signal per control: the chosen id (two-way bound), the name onSelect reported, the person to focus, compact
  // cards and motion.
  let $who: string | null = null
  let $name = "—"
  let $focus: string | null = null
  let $compact = false
  let $motion = true
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => { $focus = null; queueMicrotask(() => { $focus = "ela" }) }}>Ela'yı göster</Button>
      <Button size="sm" on:click={() => $who = "kaan"}>Kaan'ı seç</Button>
      <Button size="sm" on:click={() => $compact = !$compact}>{() => ($compact ? "Geniş kartlar" : "Sık kartlar")}</Button>
      <Button size="sm" on:click={() => $motion = !$motion}>{() => ($motion ? "Hareketi kapat" : "Hareketi aç")}</Button>
    </div>
    {/* The visible output of bind:selected and onSelect. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `Seçili: ${$who ?? "yok"} · son seçilen: ${$name}`}</p>
    {() => (
      /* The props, group by group (the tree is drawn again when the card size changes):
         - class: our class (the tests find the tree by it); data: the oldest generation with partners and children.
         - bind:selected / onSelect: the chosen id (the Lab's button writes it too) and the chosen record.
         - focus: an id to bring into view; the button sets it (null first, so the same id can be asked again).
         - person: our own card content — an Avatar and the name with a mark for partners. The card stays the tree's.
         - cardSize: one person's card in px.
         - counts, controls: the fold badges and the zoom bar.
         - labels: every text; the tree's name and the spoken years here.
         - motion: false makes cards jump instead of gliding (reduced motion does the same). */
      <FamilyTree class="lab-fam" data={TREE} bind:selected={$who} onSelect={(p) => { $name = p.name }} focus={() => $focus}
        person={(p, s) => <span sx={{ flex: "row", gap: 2 }}><Avatar name={p.name} size="sm" /><span>{s.partner ? `♥ ${p.name}` : p.name}</span></span>}
        cardSize={$compact ? [140, 52] : [180, 64]} counts controls
        labels={{ tree: "Ak ailesi", years: (b) => `${b ?? "?"} doğumlu` }} motion={() => $motion} />
    )}
  </div>
}
