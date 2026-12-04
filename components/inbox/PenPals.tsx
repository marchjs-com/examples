// PenPals: the creative-but-minimal Inbox example.
//
// What it shows: a tiny inbox of letters from pen pals around the world. Click a letter to open it next to the list,
// write a reply at the bottom, star the ones you love. Everything happens at once in the view.
// When to use this pattern: a small messaging screen. Inbox needs `threads` (each with an id, a sender, a time) and,
// to show a conversation, its `messages`; the hooks (onReply, onStar…) are where your server calls go.
//
// Animation: opening a thread slides the pane, a star pops, the read dot fades; all on the motion engine.
// Accessibility: a region named "Inbox"; the list is a feed (arrow keys or j / k, Enter opens, s stars).
import { Inbox, type InboxThread } from "march/ui"

const t = (m: number) => new Date(Date.now() - m * 60_000)

export function PenPals() {
  let $threads: InboxThread[] = [
    { id: "jp", from: { name: "Yuki", color: "brand-pink" as const }, subject: "Kiraz çiçekleri 🌸", snippet: "Parktaki ağaçlar bu hafta açtı…", time: t(12), unread: true,
      messages: [{ id: "m1", text: "Parktaki ağaçlar bu hafta açtı, sana bir fotoğraf yolluyorum!", time: t(12), senderName: "Yuki" }] },
    { id: "br", from: { name: "Lucas", color: "brand-green" as const }, subject: "Karnaval hazırlığı", snippet: "Kostümümü bitirdim sayılır", time: t(180),
      messages: [{ id: "m2", text: "Kostümümü bitirdim sayılır. Senin şehrinde de festival var mı?", time: t(180), senderName: "Lucas" }] },
    { id: "ke", from: "Amani", subject: "Safari", snippet: "Bugün bir zürafa gördük!", time: t(60 * 26), starred: true,
      messages: [{ id: "m3", text: "Bugün bir zürafa gördük!", time: t(60 * 26), senderName: "Amani" }] },
  ]
  // A reply is added to the thread's messages as "mine" (the stand-in for a server call).
  const reply = (th: { id: string }, text: string) => {
    $threads = $threads.map((x) => (x.id !== th.id ? x : { ...x, snippet: text, messages: [...(x.messages ?? []), { id: "r" + Date.now(), text, time: new Date(), mine: true, senderName: "Sen" }] }))
  }
  // Inbox needs a height: the list and the thread scroll inside it.
  return <div style={{ height: "420px" }}>
    <Inbox threads={$threads} onReply={reply} labelsAs={false} selectable={false}
      onStar={(ids: string[], on: boolean) => $threads = $threads.map((x) => (ids.includes(x.id) ? { ...x, starred: on } : x))}
      onRead={(ids: string[], read: boolean) => $threads = $threads.map((x) => (ids.includes(x.id) ? { ...x, unread: !read } : x))} />
  </div>
}
