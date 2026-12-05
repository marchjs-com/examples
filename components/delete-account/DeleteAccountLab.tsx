// DeleteAccountLab: the full-featured DeleteAccount example; it uses every prop at least once.
//
// Props shown here: deletes, keeps, reasons, feedback, confirmWith, confirmDialog, onDelete, scheduled, graceDays,
// onCancelDeletion, onExport, now, labels, icons, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// DeleteAccountLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { DeleteAccount } from "march/account"
import { Button } from "march/ui"
import { flag, heart } from "march/icons"

// A fixed clock: "days left" and the default date read `now`, so the example and its tests never depend on today.
const NOW = new Date(2026, 5, 15, 12, 0)
const DAY = 864e5

export function DeleteAccountLab() {
  // The Lab's state: the scheduled date (as the server keeps it), whether the confirm dialog is on, and the log.
  let $at: number | null = null
  let $ask = true
  let $log = "—"
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "40rem" }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => { $ask = !$ask }}>{() => ($ask ? "Son onay: açık" : "Son onay: kapalı")}</Button>
      <Button size="sm" on:click={() => { $at = NOW.getTime() + 3 * DAY }}>Sunucu: 3 gün sonra silinecek</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Son istek: ${$log}`}</p>
    {/* The props, group by group:
        - class: our own class (the tests find the panel by it).
        - deletes / keeps: what goes (a list of texts or nodes) and what stays by law (a text or node; false hides it).
        - reasons: the optional reason chips (strings or { value, label }); false hides them. feedback: the free field.
        - confirmWith: the word to type (any case). confirmDialog: ask once more in a dialog after the button; here a
          signal, so the button above turns it on and off.
        - onDelete: the hook; resolve a date (or { deleteAt }) to show the server's date, or nothing to use graceDays.
        - scheduled: the server's date, read live; while it has one the grace state shows.
        - graceDays: the grace period when onDelete gives no date.
        - onCancelDeletion: the undo ("Cancel deletion"). onExport: "Download your data first".
        - now: the clock (NOW above). labels: every text; texts with a number or a word are functions.
        - icons: warning (heading), item (list bullets), grace (the grace state), export; false hides one.
        - motion: "rise" (default), "fade", "none" / false, or (el, state) => playback. */}
    <DeleteAccount class="lab-delete"
      deletes={["Tariflerin", "Alışveriş listelerin", "Takipçilerin"]}
      keeps="Fatura kayıtları yasal süre boyunca saklanır."
      reasons={["Sıkıldım", "Çok bildirim", "Diğer"]}
      feedback
      confirmWith="kapat"
      confirmDialog={$ask}
      onDelete={(r) => { $log = `sil · ${r.reason ?? "-"} · ${r.feedback || "-"}` }}
      scheduled={() => $at}
      graceDays={14}
      onCancelDeletion={() => { $log = "vazgeç"; $at = null }}
      onExport={() => { $log = "dışa aktar" }}
      now={() => NOW}
      labels={{ title: "Hesabı kapat", submit: "Hesabı kapat", cancel: "Vazgeçtim, kalsın", typeToConfirm: (w: string) => `Onay için "${w}" yaz`, daysLeft: (n: number) => `${n} gün var` }}
      icons={{ warning: flag, grace: heart }}
      motion="fade" />
  </div>
}
