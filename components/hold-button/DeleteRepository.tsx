// DeleteRepository: a real settings screen's danger zone. Deleting a repository cannot be undone, so instead of a
// "Are you sure?" dialog the button must be held for two seconds. The server call is a promise: the button shows
// "Deleting…" while it runs, then "Deleted", or the error with a way to try again.
//
// What it shows:
// - tone="danger" colours the sweep and the done state red; icon puts a trash icon before the label.
// - onConfirm returns a promise: HoldButton shows busy (spinner, aria-busy, disabled) until it settles. A rejected
//   promise shows `labels.error` (here a function that reads the error) and the button can be held again.
// - onCancel tells you a hold was given up (with how far it got): useful for a hint or analytics.
// - Keyboard: focus the button and hold Space or Enter; letting go early cancels.
// When to use it: destructive actions on one thing (a repository, a project, an account) where a dialog would be one
// click too easy.
import { HoldButton } from "march/confirm"
import { Card, Badge } from "march/ui"

// A pretend server: the first call fails (to show the error state), the next one succeeds.
let calls = 0
const deleteRepository = (name: string) => new Promise<void>((ok, no) => setTimeout(() => (++calls === 1 ? no(new Error("Sunucuya ulaşılamadı")) : ok()), 900))

export function DeleteRepository() {
  // What happened last, shown under the card.
  let $note = ""
  let $deleted = false
  return <Card title="Tehlikeli bölge" style={{ maxWidth: "36rem" }}>
    <div sx={{ flex: "col", gap: 3 }}>
      <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
        <strong>hadi/kampanya-sitesi</strong>
        {() => ($deleted ? <Badge tone="danger">Silindi</Badge> : <Badge>Herkese açık</Badge>)}
      </div>
      <p sx={{ text: "sm", color: "muted" }}>Depo, 1.204 commit, 18 dal ve tüm sürümler kalıcı olarak silinir. Bu işlem geri alınamaz.</p>
      {/* The props:
          - duration={2000}: two seconds of holding, long enough to be deliberate;
          - resetAfter={false}: after the delete the button stays "Deleted" (there is nothing left to delete);
          - disabled: once deleted the button cannot be used again;
          - labels: every text the button can show, in our language. `error` is a function so the server's message
            can be part of it. */}
      <HoldButton tone="danger" icon="lucide:trash-2" duration={2000} resetAfter={false} disabled={() => $deleted}
        labels={{ holding: "Bırakma, siliniyor…", busy: "Siliniyor…", done: "Silindi", hint: "Silmek için basılı tutun",
          error: (e: unknown) => `${(e as Error).message}. Yeniden basılı tut` }}
        onCancel={(p: number) => { $note = `Vazgeçildi (%${Math.round(p * 100)})` }}
        onConfirm={async () => { await deleteRepository("hadi/kampanya-sitesi"); $deleted = true; $note = "Depo silindi" }}>
        Depoyu silmek için basılı tut
      </HoldButton>
      <p sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => $note}</p>
    </div>
  </Card>
}
