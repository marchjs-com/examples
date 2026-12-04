import { ActionApproval, lineDiff, type ApprovalDecision } from "march/app"
import { Button, Badge } from "march/ui"
import { animate } from "march/motion"
import { trash } from "march/icons"

// ActionApprovalLab: every ActionApproval prop in one place, the full-featured reference example.
// Props used: request, title, tool, icon, risk, reason, input, changes (lines, { before, after }, false), previewOpen,
// warning, editable, note, allowAlways, timeout, autoFocus, decision, onDecide, onUndo, labels, motion ("fade", false
// and our own function), class. Helper: lineDiff.
// Use it to look up a prop and as the fixture ActionApprovalLab.test.tsx checks (the lab-… classes are its hooks).

export function ActionApprovalLab() {
  let $log: string[] = []
  const note = (s: string) => { $log = [...$log.slice(-3), s] }
  // a decision from outside: a restored chat shows the receipt straight away
  let $restored: ApprovalDecision | null = { ok: true, by: "approve", at: Date.UTC(2026, 11, 4, 9, 30) }
  const diffOps = lineDiff("a\nb", "a\nc").map((l) => l.op).join(",")
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Badge class="lab-log">{() => $log.join(" · ") || "—"}</Badge>
      <Badge class="lab-diff">{diffOps}</Badge>
      <Button class="lab-reopen" size="sm" variant="ghost" on:click={() => { $restored = null }}>Reopen restored</Button>
    </div>

    {/* .lab-full: our own title, tool, icon and reason over the request's; high risk; editable parameters; a note
        field; a warning; our labels; motion "fade"; autoFocus off (this Lab has several cards). */}
    <ActionApproval class="lab-full" request={{ id: "r1", tool: "fs.delete", title: "Delete", input: { path: "/tmp/old", recursive: true, keep: 2 } }}
      title="Delete the old build folder" tool="fs.rm" icon={trash} risk="high" reason="It is 2 GB and a week old"
      editable note warning="This cannot be undone." autoFocus={false} motion="fade"
      labels={{ approve: "Yes, delete", deny: "Keep it", always: "Always for now", note: "Message to the bot", high: "Danger zone" }}
      onDecide={(d: ApprovalDecision) => note(`${d.by} ${d.ok}${d.note ? ` "${d.note}"` : ""}`)}
      onUndo={() => note("undo")} />

    {/* .lab-list: low risk, changes as a list closed at first, no "always" button, a 2 s countdown that denies by itself. */}
    <ActionApproval class="lab-list" title="Archive 3 chats" tool="chat.archive" risk="low" changes={["Chat A", "Chat B", "Chat C"]}
      previewOpen={false} allowAlways={false} timeout={2} autoFocus={false} onDecide={(d: ApprovalDecision) => note(`list ${d.by}`)} />

    {/* .lab-diff-card: changes as { before, after } (a line diff), the input given directly, our own motion. */}
    <ActionApproval class="lab-diff-card" title="Rename the file" tool="fs.rename" input={{ from: "a.txt", to: "b.txt" }}
      changes={{ before: "a.txt", after: "b.txt" }} autoFocus={false}
      motion={(el: HTMLElement) => animate(el, { opacity: [0, 1] }, { duration: 120 })} />

    {/* .lab-restored: `decision` from outside shows the receipt; null shows the open card. changes={false}: no preview;
        motion={false}: no entrance and no fold. */}
    <ActionApproval class="lab-restored" title="Send the report" tool="mail.send" changes={false} decision={() => $restored} autoFocus={false} motion={false} />
  </div>
}
