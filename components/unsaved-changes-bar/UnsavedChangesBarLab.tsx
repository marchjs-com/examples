// UnsavedChangesBarLab: the full-featured UnsavedChangesBar example; it uses every prop at least once.
//
// Props shown here: count, onSave, onDiscard, onError, placement, hotkey, dirty, id, name, savedFor, labels,
// saveIcon, icon, extra, motion, attention and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// UnsavedChangesBarLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button, Badge } from "march/ui"
import { UnsavedChangesBar } from "march/settings"
import { dirtyState } from "march/managers/dirty"
import { animate } from "march/motion"

export function UnsavedChangesBarLab() {
  // The Lab's own state: how many changes are "unsaved" (buttons change it), whether the next save fails, the
  // placement, whether the motion is our own, and what the bar reported last.
  let $count = 0
  let $fail = false
  let $inline = false
  let $own = false
  let $log = "—"
  // The save hook: a promise; rejecting it shows the reason in the bar.
  const save = () => new Promise<void>((ok, no) => setTimeout(() => { if ($fail) no(new Error("disk dolu")); else { $count = 0; $log = "kaydedildi"; ok() } }, 50))
  // A failed save's error (casts stay outside JSX).
  const failed = (e: unknown) => { $log = `hata: ${e instanceof Error ? e.message : String(e)}` }
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $count = $count + 1}>Bir değişiklik</Button>
      <Button size="sm" on:click={() => $fail = !$fail}>{() => ($fail ? "Kayıt başarılı olsun" : "Kayıt başarısız olsun")}</Button>
      <Button size="sm" on:click={() => $inline = !$inline}>{() => ($inline ? "Yüzen yap" : "Şerit yap")}</Button>
      <Button size="sm" on:click={() => $own = !$own}>{() => ($own ? "Hazır hareket" : "Kendi hareketim")}</Button>
      <Button size="sm" on:click={async () => { $log = (await dirtyState().confirmLeave()) ? "çıkıldı" : "kalındı" }}>Ayrılmayı dene</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Değişiklik: ${$count} · son: ${$log}`}</p>
    <div sx={{ p: 2 }} style={{ minHeight: "8rem", borderRadius: "12px", background: "var(--m-surface-2)" }}>
      {/* The props, group by group:
          - class: our class (the tests find the bar by it).
          - count: unsaved changes; an accessor, so the bar follows it.
          - onSave / onDiscard / onError: the buttons' hooks and a failed save's error.
          - placement: "floating" (default) or "inline".
          - hotkey: the save shortcut ("mod+s" is Ctrl + S, ⌘ + S on a Mac); false turns it off.
          - dirty / id / name: the dirty-state registry (default the app's), our id in it, and the name the leave
            question lists.
          - savedFor: how long "saved" stays (ms).
          - labels: every text; message gets the count.
          - saveIcon / icon: the Save button's icon, and an icon before the message.
          - extra: content between the message and the buttons.
          - motion: "slide" (default), "fade", "none" / false, or (el, shown) => playback; ours drops the bar from
            above with march/motion's animate (it honours reduced motion).
          - attention: what happens when a leave is refused: "shake" (default), "pulse", "none" / false, or (el) => … */}
      <UnsavedChangesBar class="lab-unsaved" count={() => $count} onSave={save}
        onDiscard={() => { $count = 0; $log = "atıldı" }} onError={failed}
        placement={() => ($inline ? "inline" : "floating")} hotkey="mod+s" dirty={dirtyState()} id="lab-doc" name="Lab belgesi" savedFor={800}
        labels={{ message: (n: number) => `${n} değişiklik bekliyor`, save: "Kaydet", discard: "Vazgeç", saving: "Kaydediliyor…", saved: "Hepsi kaydedildi",
          error: (r: string) => `Kaydedilemedi (${r})`, bar: "Belge değişiklikleri" }}
        saveIcon="lucide:cloud-upload" icon="lucide:pencil" extra={<Badge tone="warn">Taslak</Badge>}
        motion={() => ($own ? (el: HTMLElement, shown: boolean) => animate(el, { opacity: shown ? [0, 1] : [1, 0], transform: shown ? ["translateY(-12px)", "none"] : ["none", "translateY(-12px)"] }, { duration: 220 }) : "slide")}
        attention="pulse" />
    </div>
  </div>
}
