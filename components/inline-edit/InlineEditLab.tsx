// InlineEditLab: the full-featured InlineEdit example; it uses every prop at least once.
//
// Props shown here: value / bind:value, onChange, editor (text, textarea, own), onSave, validate, label, placeholder,
// display, blur, trigger, selectOnEdit, buttons, editing, onEditingChange, onCancel, editIcon, icons, labels, motion,
// disabled, readonly and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// InlineEditLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { InlineEdit } from "march/entry"
import { Button, NumberInput } from "march/ui"
import { animate } from "march/motion"

export function InlineEditLab() {
  // The Lab's own state: the values, whether the next save fails, whether the title is being edited (controlled from
  // outside with a button), and a log of what InlineEdit told us.
  let $title = "Yıllık rapor"
  let $summary = ""
  let $pages = 12
  let $fail = false
  let $editing = false
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $fail = !$fail}>{() => ($fail ? "Kayıt başarılı olsun" : "Kayıt hata versin")}</Button>
      <Button size="sm" on:click={() => $editing = true}>Başlığı düzenle</Button>
    </div>
    {/* The title, group by group:
        - class: our class (the tests find it by it).
        - bind:value: the saved value; written only after onSave resolves.
        - label / placeholder: the accessible name ("Başlık: Yıllık rapor") and the text shown when it is empty.
        - validate: a message keeps the editor open; null lets the save go on.
        - onSave: a promise; we wait 300 ms, then fail or pass depending on $fail. A rejection's message shows under the
          editor and the draft stays.
        - editing / onEditingChange: controlled from our button, and told back when it ends.
        - onCancel: Escape (or the × button) dropped the draft.
        - buttons + icons: ✓ and × next to the editor, with our own icons.
        - selectOnEdit={false}: the caret goes to the end instead of selecting all.
        - editIcon: our own hint icon instead of the pencil.
        - labels: every text InlineEdit writes itself.
        - motion: our own swap, a small drop with march/motion's animate (which honours reduced motion). */}
    <InlineEdit class="lab-title" bind:value={$title} label="Başlık" placeholder="Başlıksız"
      validate={(v: string) => (v.trim() ? null : "Başlık boş olamaz")}
      onSave={(v: string) => new Promise<void>((ok, no) => setTimeout(() => { if ($fail) no(new Error("Sunucu kapalı")); else { $log = `kaydedildi: ${v}`; ok() } }, 300))}
      editing={() => $editing} onEditingChange={(on: boolean) => { $editing = on }} onCancel={() => { $log = "vazgeçildi" }}
      buttons icons={{ save: "lucide:check-check", cancel: "lucide:undo-2" }} selectOnEdit={false} editIcon="lucide:pencil-line"
      labels={{ save: "Onayla", cancel: "Geri al", saving: "Kaydediliyor", failed: "Olmadı", hint: "Düzenlemek için Enter", edit: (l: string, t: string) => `${l} — ${t}` }}
      motion={(el: HTMLElement, on: boolean) => animate(el, { opacity: [0, 1], transform: [on ? "translateY(-4px)" : "translateY(4px)", "none"] }, { duration: 160 })} />
    {/* Several lines: editor="textarea" (Ctrl / ⌘ + Enter saves); leaving it cancels (blur="cancel"); a double click
        starts it (trigger="dblclick"); motion={false} swaps without a fade. onChange hears every saved value. */}
    <InlineEdit class="lab-summary" value={$summary} onChange={(v: string) => { $summary = v; $log = "özet değişti" }} label="Özet" editor="textarea"
      placeholder="Özet ekleyin" blur="cancel" trigger="dblclick" motion={false} />
    {/* Our own editor: a NumberInput. ctx.ref tells InlineEdit what to focus; ctx.setValue changes the draft; Enter
        still saves (it bubbles up from the input). display writes the number our way; blur="none" keeps it open. */}
    <InlineEdit class="lab-pages" bind:value={$pages} label="Sayfa" blur="none" display={(n: number) => `${n} sayfa`}
      editor={(ctx: { value: () => number; setValue: (n: number) => void; ref: (el: HTMLElement) => void; label: string }) =>
        <NumberInput ref={ctx.ref} value={ctx.value()} onChange={(n: number) => ctx.setValue(n)} min={1} aria-label={ctx.label} />} />
    {/* Locked values: disabled (greyed, out of the tab order) and readonly (shown, never edited). */}
    <InlineEdit class="lab-locked" value="Arşivlendi" label="Durum" disabled />
    <InlineEdit value="v1.0" label="Sürüm" readonly />
    <p sx={{ text: "sm", color: "muted" }}>{() => `Başlık: ${$title} · Sayfa: ${$pages} · son: ${$log}`}</p>
  </div>
}
