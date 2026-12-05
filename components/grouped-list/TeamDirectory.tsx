// TeamDirectory: a real-life GroupedList. A company directory: people under sticky letter headers, avatars, roles,
// an A–Z rail at the edge, and multiple selection with a BulkActionBar that appears when someone is picked.
//
// What it shows and why: with no `groupBy`, the list files each person under the first letter of their name (in the
// visitor's alphabet). `index` adds the IndexRail: it jumps to a letter and follows the scroll. `selection="multiple"`
// turns rows into toggles and bind:value keeps the picked ids; BulkActionBar (also in march/workspace) reads their
// count and offers what to do with them. `height` makes the list scroll inside a fixed box, so the headers stick.
// Keyboard: arrows walk the rows, Space / Enter picks one, the rail is its own slider, Escape in the bar clears.
import { GroupedList, BulkActionBar } from "march/workspace"
import { Avatar } from "march/ui"
import { mail, users } from "march/icons"

const PEOPLE = [
  ["Ayşe Demir", "Tasarım lideri"], ["Ahmet Kaya", "Ön yüz geliştirici"], ["Burak Şahin", "Arka uç geliştirici"],
  ["Can Yılmaz", "Mobil geliştirici"], ["Deniz Ak", "Kullanıcı araştırması"], ["Ece Tunç", "Veri analisti"],
  ["Emre Koç", "Ön yüz geliştirici"], ["Gökhan Uz", "DevOps"], ["Kemal Taş", "Güvenlik"], ["Mert Çelik", "Mobil geliştirici"],
  ["Selin Ateş", "Ürün yöneticisi"], ["Tolga Er", "Test"], ["Zeynep Ulu", "Mühendislik yöneticisi"],
].map(([name, role], i) => ({ id: `u${i}`, name, role }))

export function TeamDirectory() {
  let $picked: string[] = []
  return <div sx={{ flex: "col", gap: 2, p: 2 }} style={{ maxWidth: "28rem" }}>
    {/* title / sub / lead: the ListRow's slots, read from each person. */}
    <GroupedList items={PEOPLE} index height="24rem" selection="multiple" bind:value={$picked}
      title={(p) => p.name} sub={(p) => p.role} lead={(p) => <Avatar name={p.name} size="sm" />} />
    {/* The bar shows while someone is picked; "Select all" fills the selection, the × clears it. */}
    <BulkActionBar count={$picked.length} total={PEOPLE.length} placement="inline"
      onSelectAll={() => $picked = PEOPLE.map((p) => p.id)} onClear={() => $picked = []}
      actions={[
        { id: "mail", label: "E-posta gönder", icon: mail, showLabel: true, onSelect: () => {} },
        { id: "team", label: "Ekibe ekle", icon: users, onSelect: () => {} },
      ]} />
  </div>
}
