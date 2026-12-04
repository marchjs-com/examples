import { approvalCard, type ApprovalDecision, type ApprovalRequestLike } from "march/app"
import { Button, Card } from "march/ui"

// An e-mail agent that needs permission: the real-life use of ActionApproval through approvalCard().
// An agent framework calls an `approve(request)` hook and waits for its answer. approvalCard(request) gives exactly
// that: `view` (a component to draw where the conversation is) and `decision` (a Promise of the person's answer).
// Return `decision` from the hook and the agent continues when a button is pressed.
//
// The card shows what will change: here `changes` is { before, after }, drawn as a line diff of the draft. `editable`
// lets the person fix the subject before approving (the edited input comes back in the decision), `note` adds a field
// for a message to the assistant, and `timeout` denies by itself after 30 s unless someone is on the card.

const BEFORE = "Konu: Toplantı\nMerhaba Deniz,\nYarınki toplantı 10.00'da."
const AFTER = "Konu: Toplantı saati değişti\nMerhaba Deniz,\nYarınki toplantı 11.30'a alındı.\nYer: 3. kat"

export function AgentInbox() {
  let $card: (() => unknown) | null = null
  let $log: string[] = []
  // The agent's approve hook: draw the card, wait for the decision, carry on.
  const approve = async (request: ApprovalRequestLike): Promise<ApprovalDecision> => {
    const { view, decision } = approvalCard(request, {
      changes: { before: BEFORE, after: AFTER }, editable: ["subject"], note: true, timeout: 30,
      warning: "Gönderilen e-posta geri alınamaz.",
    })
    $card = view
    const d = await decision
    $log = [...$log, d.ok ? `Gönderildi: “${(d.input as { subject: string }).subject}”${d.note ? ` (not: ${d.note})` : ""}` : `Gönderilmedi (${d.by})`]
    return d
  }
  // The agent's run: it wants to send one mail and asks first.
  const run = () => void approve({ id: crypto.randomUUID(), tool: "mail.send", title: "Deniz'e toplantı güncellemesini gönder",
    input: { to: "deniz@ornek.com", subject: "Toplantı saati değişti" }, reason: "Takvimde toplantı saati değişti" })

  return <Card>
    <div sx={{ flex: "col", gap: 3 }}>
      <Button variant="primary" on:click={run}>Asistanı çalıştır</Button>
      {() => ($card ? $card() : null)}
      <ul sx={{ m: 0 }}>{() => $log.map((l) => <li>{l}</li>)}</ul>
    </div>
  </Card>
}
