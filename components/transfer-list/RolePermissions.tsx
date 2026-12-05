// RolePermissions: a real admin screen — give a role its permissions. Forty permissions do not fit one row of
// checkboxes; two searchable lists do: the left one is what the role may not do yet, the right one what it may.
//
// What it shows:
// - `hint` puts the permission's area under its name, and the search matches it too ("fatura" finds every billing
//   permission).
// - `disabled` items: "Sahiplik devri" belongs to owners only. It stays on its side, cannot be checked, moved or
//   dragged, and "move all" skips it.
// - `onMove(keys, to)` is the hook for your own reaction (here: a line in the change log); the value itself still
//   arrives through bind:value. Saving is your code: the component never talks to a server.
// - `reorder={false}`: a set of permissions has no order, so dragging inside the right list is off (dragging between
//   the lists, Enter and double click still move).
// When to use it: assigning many items from a large set where people need to search and review both sides.
import { TransferList } from "march/entry"
import { Button } from "march/ui"

const AREAS: Record<string, string[]> = {
  "Kullanıcılar": ["Kullanıcıları gör", "Kullanıcı davet et", "Kullanıcı sil", "Rolleri değiştir"],
  "Faturalar": ["Faturaları gör", "Fatura kes", "İade yap"],
  "Raporlar": ["Raporları gör", "Rapor dışa aktar", "Panoyu düzenle"],
  "Ayarlar": ["Ayarları gör", "Ayarları değiştir", "Sahiplik devri"],
}
// one flat list of items: a stable key, the name, the area as the hint; owners-only permissions are disabled
const PERMISSIONS = Object.entries(AREAS).flatMap(([area, names]) =>
  names.map((label, i) => ({ key: `${area}-${i}`, label, hint: area, disabled: label === "Sahiplik devri" })))

export function RolePermissions() {
  let $granted: string[] = ["Kullanıcılar-0", "Raporlar-0"]
  let $saved: string[] = ["Kullanıcılar-0", "Raporlar-0"]
  let $log: string[] = []
  const nameOf = (k: string) => PERMISSIONS.find((p) => p.key === k)?.label ?? k
  // the change log: onMove tells which keys went where
  const onMove = (keys: string[], to: "available" | "chosen") => {
    $log = [`${keys.map(nameOf).join(", ")} ${to === "chosen" ? "verildi" : "geri alındı"}`, ...$log].slice(0, 4)
  }
  // dirty: the value differs from what was saved last
  const dirty = () => $granted.length !== $saved.length || $granted.some((k) => !$saved.includes(k))
  return <div sx={{ flex: "col", gap: 2 }}>
    <h3>Rol: Muhasebe</h3>
    <TransferList items={PERMISSIONS} bind:value={$granted} onMove={onMove} reorder={false} size="sm"
      labels={{ available: "Yetkisi yok", chosen: "Yetkili", search: "Yetki ara" }} aria-label="Muhasebe rolünün yetkileri" />
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* the save button is enabled only when something changed */}
      <Button variant="primary" disabled={() => !dirty()} on:click={() => { $saved = [...$granted]; $log = ["Kaydedildi", ...$log].slice(0, 4) }}>Kaydet</Button>
      <Button variant="ghost" disabled={() => !dirty()} on:click={() => { $granted = [...$saved] }}>Geri al</Button>
    </div>
    <ul sx={{ text: "sm", color: "muted" }}>{() => $log.map((line) => <li>{line}</li>)}</ul>
  </div>
}
