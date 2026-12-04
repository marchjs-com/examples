import { OfflineBand } from "march/app"
import { Button, Card, TextInput } from "march/ui"

// A notes app that keeps working without a connection: the real-life use of OfflineBand.
// While offline, every note you add waits in a queue; the band says how many changes will be sent ("2 changes will be
// sent") and offers a Retry button. When the connection returns, the queue is sent and the band says "Back online".
//
// The pieces an app needs:
// - `queued`: how many changes are waiting (0 hides that line). Read it from your own outbox (here a signal).
// - `onRetry`: what Retry does. Return a promise and the button stays busy (with a spinner) until it settles.
// - `tone`: the offline colour; "warn" suits an app where unsent work matters.
// In a real app drop the `online` prop: the band then follows the browser's connection by itself.

export function NotesSync() {
  let $online = true
  let $draft = ""
  let $notes: string[] = ["Süt al", "Ece'yi ara"]
  let $outbox: string[] = []

  // Pretend server: sending takes 700 ms. While offline it fails, like a real request would.
  const send = () => new Promise<void>((resolve, reject) => setTimeout(() => ($online ? resolve() : reject(new Error("offline"))), 700))

  const add = () => {
    const text = $draft.trim()
    if (!text) return
    $notes = [...$notes, text]
    $draft = ""
    // offline: queue the change instead of losing it
    if (!$online) $outbox = [...$outbox, text]
  }
  // Retry (or the connection coming back): send the queue, then empty it.
  const flush = async () => { await send(); $outbox = [] }

  return <Card>
    <div sx={{ flex: "col", gap: 3 }}>
      <OfflineBand online={() => $online} position="inline" tone="warn" queued={() => $outbox.length}
        onRetry={flush} backFor={3000} />
      <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
        <TextInput value={$draft} setValue={(v: string) => { $draft = v }} ariaLabel="Yeni not" placeholder="Yeni not"
          onKeyDown={(e: KeyboardEvent) => { if (e.key === "Enter") add() }} />
        <Button on:click={add}>Ekle</Button>
        {/* The demo's own switch for the connection; when it comes back the queue is sent by itself. */}
        <Button variant="ghost" on:click={() => { $online = !$online; if ($online && $outbox.length) void flush() }}>
          {() => ($online ? "Bağlantıyı kes" : "Bağlan")}
        </Button>
      </div>
      <ul sx={{ flex: "col", gap: 1, m: 0 }}>
        {() => $notes.map((n) => <li>{n}{$outbox.includes(n) ? " ⏳" : ""}</li>)}
      </ul>
    </div>
  </Card>
}
