// Whiteboard: the real-life LiveCursors example.
//
// What it shows: a planning board with sticky notes. Move your mouse over it: your position is sent (throttled) to a
// pretend room and an "echo" teammate follows you with a short delay. Click to make a ripple on their side. Two more
// teammates work on their own: one selects a note (a coloured selection box), one writes with a text caret and says
// something in cursor chat.
// When to use this pattern: whiteboards, design tools, maps: anything several people point at together. Send your own
// position with onLocalMove (ratio units, so different screen sizes agree) and draw everyone else with `cursors`.
//
// Animation: cursors glide on a spring, clicks ripple, carets blink, chat bubbles pop; all on the motion engine.
// Accessibility: the layer is decorative; announce={true} reads joins, leaves and chat messages politely.
import { LiveCursors, Card } from "march/ui"
import { onCleanup } from "march"

type Cursor = { id: string; name: string; x: number; y: number; shape?: "pointer" | "caret"; height?: number; chat?: string | null; clicks?: number; selection?: { x: number; y: number; width: number; height: number }[] }

export function Whiteboard() {
  // Two teammates on their own: Ece selects the first note, Can types in the second one and chats.
  let $others: Cursor[] = [
    { id: "ece", name: "Ece", x: 0.16, y: 0.3, selection: [{ x: 0.06, y: 0.12, width: 0.26, height: 0.32 }] },
    { id: "can", name: "Can", x: 0.58, y: 0.28, shape: "caret", height: 18, chat: "Bütçeyi buraya yazıyorum" },
  ]
  // The echo teammate copies your position 400 ms later (a stand-in for the network round trip).
  let $echo: Cursor | null = null
  let clicks = 0
  const onMove = (p: { x: number; y: number } | null) => setTimeout(() => { $echo = p ? { id: "echo", name: "Sen (yankı)", x: p.x, y: p.y, clicks } : null }, 400)
  const onClick = () => { clicks++; if ($echo) $echo = { ...$echo, clicks } }
  // Can's chat bubble goes away after a while and comes back: chat is just a field of the cursor.
  const timer = setInterval(() => { $others = $others.map((c) => (c.id === "can" ? { ...c, chat: c.chat ? null : "Bütçeyi buraya yazıyorum" } : c)) }, 4000)
  onCleanup(() => clearInterval(timer))
  return <div style={{ position: "relative" }}>
    <div sx={{ flex: ["row", "wrap"], gap: 3, p: 4 }}>
      <Card title="Hedefler">Mayıs lansmanı</Card>
      <Card title="Bütçe">Yazılıyor…</Card>
      <Card title="Ekip">4 kişi</Card>
    </div>
    {/* cursors: everyone else (the echo joins when you move). onLocalMove / onLocalClick: your own pointer, to send.
        idleAfter: fade after 4 s without a move. announce: screen readers hear joins and chat. */}
    <LiveCursors cursors={$echo ? [...$others, $echo] : $others} onLocalMove={onMove} onLocalClick={onClick} idleAfter={4000} announce />
  </div>
}
