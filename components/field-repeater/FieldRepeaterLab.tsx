// FieldRepeaterLab: the full-featured FieldRepeater example; it uses every prop at least once.
//
// Props shown here: value / bind:value, onChange, children (row, setRow, index, tools), template, min, max, addLabel,
// sortable, duplicable, removable, empty, onAdd, onRemove, icons, labels, motion, disabled, readonly and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// FieldRepeaterLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { FieldRepeater } from "march/entry"
import { Button, Empty, TextInput } from "march/ui"
import { animate } from "march/motion"

type Phone = { kind: string; number: string }

export function FieldRepeaterLab() {
  let $phones: Phone[] = [{ kind: "Cep", number: "0532 000 00 00" }]
  let $tags: { text: string }[] = []
  let $log = "—"
  return <div sx={{ flex: "col", gap: 4 }}>
    {/* The phones, group by group:
        - class: our class (the tests find it by it).
        - bind:value: the array of records.
        - template: a function, so each new row gets a fresh object.
        - min / max: remove switches off at 1, add at 3 (each with a hint).
        - addLabel: the add button's text (wins over labels.add).
        - sortable / duplicable / removable: every row tool on (the defaults, written out).
        - onAdd / onRemove: what changed.
        - icons: our own add and duplicate icons.
        - labels: every text FieldRepeater writes or says.
        - motion: our own enter / leave / move, with march/motion's animate (reduced motion respected); it returns the
          playback so FieldRepeater waits for "leave" before removing the row.
        - children: one row; `row()` is the record, `set(part)` merges, `i()` the index, `tools` has remove / duplicate
          / move (here a "↑ başa" button that moves the row to the top). */}
    <FieldRepeater class="lab-phones" bind:value={$phones} template={() => ({ kind: "Ev", number: "" })} min={1} max={3} addLabel="Numara ekle"
      sortable duplicable removable onAdd={(p: Phone, i: number) => { $log = `eklendi ${i + 1}` }} onRemove={(p: Phone, i: number) => { $log = `kaldırıldı ${i + 1}` }}
      icons={{ add: "lucide:phone-call", duplicate: "lucide:copy-plus" }}
      labels={{ row: (n: number) => `Telefon ${n}`, list: "Telefonlar", duplicate: "Kopyala", remove: "Sil", moveUp: "Yukarı", moveDown: "Aşağı", drag: "Sürükle",
        max: (n: number) => `En fazla ${n} numara`, min: (n: number) => `En az ${n} numara`, added: (n: number) => `Telefon ${n} eklendi`, removed: (n: number) => `Telefon ${n} silindi`, moved: (n: number) => `${n}. sıraya taşındı` }}
      motion={(el: HTMLElement, phase: string) => (phase === "leave"
        ? animate(el, { opacity: [1, 0], transform: ["none", "translateX(12px)"] }, { duration: 160 })
        : animate(el, { opacity: [phase === "enter" ? 0 : 1, 1] }, { duration: 160 }))}>
      {(row: () => Phone, set: (part: Partial<Phone>) => void, i: () => number, tools: { move: (d: number) => void }) => [
        <TextInput value={row().kind} onChange={(kind: string) => set({ kind })} aria-label="Tür" />,
        <TextInput value={row().number} onChange={(number: string) => set({ number })} aria-label="Numara" />,
        <Button size="sm" variant="ghost" disabled={() => i() === 0} on:click={() => tools.move(-i())}>↑ başa</Button>,
      ]}
    </FieldRepeater>
    <p sx={{ text: "sm", color: "muted" }}>{() => `${$phones.map((p) => `${p.kind}: ${p.number || "—"}`).join(" · ")} · son: ${$log}`}</p>
    {/* An empty list with our own empty state (empty), no reordering, no duplicate, plain motion (motion="fade"); the
        values come in through value + onChange instead of bind:value. */}
    <FieldRepeater class="lab-tags" value={$tags} onChange={(v: { text: string }[]) => { $tags = v }} template={{ text: "" }}
      sortable={false} duplicable={false} motion="fade"
      empty={<Empty size="sm" title="Etiket yok">Aşağıdaki düğmeyle ekleyin.</Empty>}>
      {(row: () => { text: string }, set: (part: { text: string }) => void) => <TextInput value={row().text} onChange={(text: string) => set({ text })} aria-label="Etiket" />}
    </FieldRepeater>
    <Button size="sm" on:click={() => $tags = [...$tags, { text: "yeni" }]}>Dışarıdan etiket ekle</Button>
    {/* Locked lists: disabled and readonly show the rows without any tools; motion={false} and removable={false}. */}
    <FieldRepeater class="lab-locked" value={[{ text: "kilitli" }]} template={{ text: "" }} disabled motion={false} removable={false}>
      {(row: () => { text: string }) => <span>{() => row().text}</span>}
    </FieldRepeater>
    <FieldRepeater value={[{ text: "salt okunur" }]} template={{ text: "" }} readonly>
      {(row: () => { text: string }) => <span>{() => row().text}</span>}
    </FieldRepeater>
  </div>
}
