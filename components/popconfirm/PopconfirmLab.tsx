// PopconfirmLab: the full-featured Popconfirm example; it uses every prop at least once.
//
// Props shown here: title, description, trigger, children (in the second one), onConfirm, onCancel, tone, placement,
// icon, focus, open / setOpen (bind:open), disabled, labels, motion, class and panelClass.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// PopconfirmLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button, IconButton } from "march/ui"
import { Popconfirm } from "march/confirm"

export function PopconfirmLab() {
  // The Lab's own state: the open state (controlled), whether the server fails, a lock, and a log of the hooks.
  let $open = false
  let $fail = false
  let $locked = false
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $open = true}>Dışarıdan aç</Button>
      <Button size="sm" on:click={() => $fail = !$fail}>{() => ($fail ? "Sunucu çalışsın" : "Sunucu hata versin")}</Button>
      <Button size="sm" on:click={() => $locked = !$locked}>{() => ($locked ? "Kilidi aç" : "Kilitle")}</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Açık: ${$open ? "evet" : "hayır"} · son: ${$log}`}</p>
    <div sx={{ flex: ["row", "wrap"], gap: 3 }} style={{ alignItems: "center" }}>
      {/* The first one, prop by prop:
          - trigger: text becomes a Button (or give any node); class goes on the wrapper, panelClass on the panel.
          - title / description: the question and the line under it.
          - tone="danger": a red Confirm, the ⚠ icon, Cancel focused first. focus="confirm" overrides that choice.
          - icon: true (default), false, or our own icon.
          - placement: the side of the panel; it flips when there is no room.
          - bind:open: the open state is ours (open + setOpen); "Dışarıdan aç" opens it from outside.
          - disabled: the trigger does not open it.
          - labels: every text; error comes before the error's message.
          - motion: the panel's entrance ("scale", "fade", "rise", "none" / false).
          - onCancel(why) and the async onConfirm. */}
      <Popconfirm class="lab-pop" panelClass="lab-pop-panel" trigger="Arşivi temizle"
        title="Arşiv temizlensin mi?" description="30 günden eski 128 ileti silinir."
        tone="danger" focus="confirm" icon="lucide:archive-x" placement="bottom-start"
        bind:open={$open} disabled={() => $locked} motion="rise"
        labels={{ confirm: "Temizle", cancel: "Vazgeç", error: "Temizlenemedi" }}
        onCancel={(why: string) => { $log = `vazgeçildi (${why})` }}
        onConfirm={() => new Promise<void>((ok, no) => setTimeout(() => {
          if ($fail) { $log = "hata"; no(new Error("bağlantı yok")) } else { $log = "temizlendi"; ok() }
        }, 300))} />
      {/* The second one: the trigger is the child (an IconButton), no tone (primary Confirm, focused first), the
          default "Are you sure?" question from labels.title, no icon, motion={false}. */}
      <Popconfirm icon={false} motion={false} labels={{ title: "Sabitlensin mi?" }} placement="top"
        onConfirm={() => { $log = "sabitlendi" }}>
        <IconButton icon="lucide:pin" label="Sabitle" />
      </Popconfirm>
    </div>
  </div>
}
