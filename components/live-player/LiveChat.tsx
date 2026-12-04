import { LivePlayer } from "march/video"
import type { ChatMessage } from "march/composite"

// LiveChat: a stream with its chat beside it (under it on a narrow screen). Write a message: it joins the list at once.
// The chat button in the player's bar hides and shows the chat.
// Use this pattern for streams with an audience: Q&A sessions, launches, game nights.
export function LiveChat() {
  // the messages, oldest first, in ChatThread's shape: { id, text, time, senderName?, mine? }
  let $messages: ChatMessage[] = [
    { id: "1", text: "Yayın başladı!", time: Date.now(), senderName: "HADİ" },
    { id: "2", text: "Selam herkese 👋", time: Date.now(), senderName: "Ayşe" },
  ]
  // onSend: shows the composer; we append the message as ours (mine: true draws it on the other side)
  const send = (text: string) => { $messages = [...$messages, { id: String(Date.now()), text, time: Date.now(), mine: true }] }
  return <LivePlayer src="/media/hadi-waves.webm" title="Soru-cevap" live messages={() => $messages} onSend={send} player={{ muted: true, loop: true }} />
}
