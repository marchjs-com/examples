// FamilyArchive: a real-life FamilyTree. A family archive: search a relative by name, jump to them, read their card.
//
// What it shows and why:
// - `focus`: give it a person's id and the tree opens the folded families above them and centres them in the view.
//   We feed it from a SearchBox: the first match of the typed name.
// - bind:selected + onSelect: the chosen person's id comes back, and onSelect gives the whole record for the details
//   card. The tree lights up the chosen person's line (ancestors and descendants).
// - Partners are FamilyPartner records (no children of their own here: children belong to the couple's main person).
// Adapt it: load the archive from your API; add your own card content with the `person` prop (photos, places).
import { FamilyTree, type FamilyPerson, type FamilyPartner } from "march/workspace"
import { SearchBox, Card } from "march/ui"

const ARCHIVE: FamilyPerson = { id: "ali", name: "Ali Kaya", born: 1938, died: 2011, partners: [{ id: "ayse", name: "Ayşe Kaya", born: 1942 }], children: [
  { id: "mehmet", name: "Mehmet Kaya", born: 1964, partners: [{ id: "zeynep", name: "Zeynep Kaya", born: 1967 }], children: [
    { id: "can", name: "Can Kaya", born: 1992 },
    { id: "elif", name: "Elif Aydın", born: 1995, partners: [{ id: "emre", name: "Emre Aydın", born: 1993 }], children: [{ id: "defne", name: "Defne Aydın", born: 2022 }] },
  ] },
  { id: "fatma", name: "Fatma Şen", born: 1969, partners: [{ id: "hasan", name: "Hasan Şen", born: 1965, died: 2020 }], children: [{ id: "selin", name: "Selin Şen", born: 1998 }] },
] }

// Every person in the archive (main people and partners), for the search.
function everyone(f: FamilyPerson): FamilyPartner[] {
  return [f, ...(f.partners ?? []), ...(f.children ?? []).flatMap(everyone)]
}
const PEOPLE = everyone(ARCHIVE)

export function FamilyArchive() {
  let $who: string | null = null
  let $card: FamilyPartner | null = null
  let $find: string | null = null
  return <div sx={{ flex: "col", gap: 2, p: 3 }}>
    {/* onSearch runs a moment after typing stops: the first name that contains the text becomes the focus. */}
    <SearchBox label="Akraba ara" placeholder="Ad yazın (ör. Defne)" onSearch={(q) => {
      const hit = q.trim() ? PEOPLE.find((p) => p.name.toLocaleLowerCase("tr").includes(q.trim().toLocaleLowerCase("tr"))) : undefined
      $find = hit?.id ?? null
      if (hit) { $who = hit.id; $card = hit }
    }} />
    <FamilyTree data={ARCHIVE} bind:selected={$who} onSelect={(p) => { $card = p }} focus={() => $find} />
    <Card>{() => ($card
      ? <span>{`${$card.name} · ${$card.born ?? "?"}${$card.died ? ` – ${$card.died}` : ""}`}</span>
      : <span>Bir kişiye tıklayın ya da adını arayın.</span>)}</Card>
  </div>
}
