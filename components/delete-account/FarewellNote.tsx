// FarewellNote: the smallest useful DeleteAccount — a habit tracker's "close my account" panel that asks for a
// friendly word instead of DELETE and gives people a week to change their mind.
//
// What it shows:
// - DeleteAccount works with no props at all (a general list of what goes, five reasons, a feedback field, "DELETE"
//   to type), but you will want at least `onDelete`, the hook that really schedules the deletion on your server.
// - `confirmWith` is what must be typed to unlock the danger button; case and spaces around it do not matter.
// - `graceDays={7}`: when onDelete resolves without a date, the account is deleted 7 days later. During that time the
//   panel shows the date, the days left and "Cancel deletion" (`onCancelDeletion`).
// - `reasons={false}` hides the reason chips; the feedback field stays.
// When to use it: every app with accounts needs an honest way out (app stores and GDPR require one).
import { DeleteAccount } from "march/account"

export function FarewellNote() {
  // What the hooks received, shown under the panel.
  let $note = ""
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "36rem" }}>
    <DeleteAccount confirmWith="elveda" graceDays={7} reasons={false}
      deletes={["42 alışkanlığın ve serilerin", "Günlük hatırlatmaların", "Rozetlerin ve istatistiklerin"]}
      // onDelete gets { reason, feedback }. A promise keeps the button busy; a rejection shows its message.
      onDelete={(r) => new Promise<void>((done) => setTimeout(() => { $note = `Görüşmek üzere! Not: ${r.feedback || "—"}`; done() }, 600))}
      // The undo: after it resolves the panel goes back to the form and says "Deletion cancelled".
      onCancelDeletion={() => { $note = "İyi ki kaldın!" }} />
    <p sx={{ text: "sm", color: "muted" }}>{() => $note || "Düğmeyi açmak için kutuya \"elveda\" yaz."}</p>
  </div>
}
