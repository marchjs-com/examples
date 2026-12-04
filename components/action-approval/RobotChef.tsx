import { ActionApproval, type ApprovalDecision } from "march/app"
import { Button } from "march/ui"

// A robot chef asking before it adds chilli: the creative, minimal use of ActionApproval.
// An assistant that acts (sends mail, deletes files, adds chilli) should ask first. The card says what will be done,
// which tool does it and how risky it is, and waits for an explicit button: Deny, Always allow for this session, or
// Approve. Nothing is decided by a key press alone. Once decided, the card folds into a one-line receipt.
//
// `request` takes an agent's approval request as it is: { id, tool, title, input, danger, reason }. danger: true makes
// it high risk (a red tone, and the first focus goes to Deny so an accidental Enter is safe).

export function RobotChef() {
  let $round = 1
  let $result = ""
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* A fresh card each round: reading $round inside the function draws a new one. */}
    {() => { const round = $round; return <ActionApproval
      request={{ id: `chef-${round}`, tool: "kitchen.spice", title: "Çorbaya 3 kaşık acı biber ekle", input: { biber: "acı", kasik: 3 }, danger: true,
        reason: "Tarif 'biraz acı' diyor, ama 3 kaşık epey acı" }}
      onDecide={(d: ApprovalDecision) => { $result = d.ok ? "🌶️ Biber eklendi" : "Çorba sade kaldı" }} /> }}
    <p sx={{ m: 0 }}>{() => $result}</p>
    <Button variant="ghost" on:click={() => { $round = $round + 1; $result = "" }}>Yeni tarif</Button>
  </div>
}
