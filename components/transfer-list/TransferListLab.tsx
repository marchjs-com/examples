// TransferListLab: the full-featured TransferList example; it uses every prop at least once.
//
// Props shown here: items, value (bind:value), onChange, onMove, max, search, moveAll, reorder, height, size,
// renderItem, empty, icons, motion, labels, disabled, readonly, invalid, name, id, aria-label, describedby and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// TransferListLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { TransferList } from "march/entry"
import { Button, Badge } from "march/ui"
import { animate } from "march/motion"

const SONGS = [
  { key: "s1", label: "Uzun İnce Bir Yoldayım", hint: "Âşık Veysel", data: 214 },
  { key: "s2", label: "Gesi Bağları", hint: "Halk", data: 188 },
  { key: "s3", label: "Kara Toprak", hint: "Âşık Veysel", data: 251 },
  { key: "s4", label: "Çanakkale İçinde", hint: "Halk", data: 196 },
  { key: "s5", label: "Dere Boyu Kavaklar", hint: "Halk", data: 167, disabled: true },
  { key: "s6", label: "Sarı Gelin", hint: "Halk", data: 230 },
]
const time = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`

export function TransferListLab() {
  // The Lab's own state: the playlist (the value), a log of the hooks, and switches for the options.
  let $list: string[] = ["s1"]
  let $log = "—"
  let $locked = false
  let $own = false
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => { $locked = !$locked }}>{() => ($locked ? "Kilidi aç" : "Kilitle")}</Button>
      <Button size="sm" on:click={() => { $own = !$own }}>{() => ($own ? "Hazır hareket" : "Kendi hareketim")}</Button>
    </div>
    {/* The props, group by group:
        - items: every song; `data` holds the length for renderItem, `disabled` keeps one song where it is.
        - bind:value: the playlist keys in order; onChange hears every new value too (here it is not needed, shown once).
        - onMove(keys, to): which keys moved and to which side ("available" | "chosen").
        - max: at most four songs; search / moveAll / reorder: the searches, the "move all" buttons, dragging and
          Alt + ↑ / ↓ (all on by default).
        - height (px of each list) and size ("sm" | "md") set the density.
        - renderItem(item, { side, checked, active, index }): our own row after the checkbox: name, artist, length.
        - empty(side, query): our own empty state per list.
        - icons: our own move-button icons (they mirror in right-to-left by themselves).
        - motion: "glide" (default), "none" / false, or (el, from) => playback. Ours drops new rows in with
          march/motion's animate; reduced motion is honoured by the engine either way.
        - labels: every text — titles, the count, the search, buttons, announcements, empty texts.
        - disabled / readonly lock everything; invalid paints the frame red (pair it with describedby for the reason);
          name adds a hidden input for a classic form post; id, aria-label and class go on the root. */}
    <TransferList class="lab-tfl" id="playlist" name="playlist" aria-label="Çalma listesi" describedby="playlist-hint"
      items={SONGS} bind:value={$list}
      onChange={(v: string[]) => { $log = `değer: ${v.join(",")}` }}
      onMove={(keys: string[], to: string) => { $log = `${keys.length} şarkı → ${to}` }}
      max={4} search moveAll reorder height={200} size="sm"
      renderItem={(it, st) => <span sx={{ flex: "row", gap: 2 }}>
        <span>{it.label}</span><span sx={{ color: "muted", text: "sm" }}>{it.hint as string}</span>
        <Badge tone="neutral">{time(it.data as number)}</Badge>
        {() => (st.side === "chosen" ? <span sx={{ color: "muted", text: "sm" }}>{`#${st.index + 1}`}</span> : null)}
      </span>}
      empty={(side, q) => <span sx={{ color: "muted", text: "sm" }}>{q ? `"${q}" yok` : side === "chosen" ? "Liste boş — şarkı ekleyin" : "Hepsi listede"}</span>}
      icons={{ toChosen: "lucide:arrow-right", toAvailable: "lucide:arrow-left", allToChosen: "lucide:chevrons-right", allToAvailable: "lucide:chevrons-left" }}
      motion={$own ? (el: HTMLElement, from: DOMRect | null) => { return animate(el, { opacity: [0, 1], transform: from ? ["scale(.9)", "none"] : ["translateY(-10px)", "none"] }, { duration: 260 }) } : "glide"}
      labels={{
        available: "Arşiv", chosen: "Çalma listesi", search: "Şarkı ara", selectAll: "Hepsini işaretle",
        count: (c: number, n: number) => (c ? `${c}/${n} işaretli` : `${n} şarkı`),
        toChosen: "Listeye ekle", allToChosen: "Hepsini ekle", toAvailable: "Listeden çıkar", allToAvailable: "Listeyi boşalt",
        moves: "Şarkıları taşı", moved: (n: number, to: string) => `${n} şarkı: ${to}`, full: (m: number) => `En çok ${m} şarkı`,
        reordered: (l: string, p: number, n: number) => `${l}: ${n} içinde ${p}.`, noMatch: (q: string) => `"${q}" yok`,
        emptyAvailable: "Hepsi listede", emptyChosen: "Liste boş",
      }}
      disabled={$locked} readonly={false} invalid={$list.length === 0} />
    <p id="playlist-hint" sx={{ text: "sm", color: "muted" }}>{() => `En az bir şarkı seçin · son olay: ${$log}`}</p>
  </div>
}
