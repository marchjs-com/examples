import { AiChat, type AiChatChunk, type AiRespondContext, type AiChatMessage } from "march/app"
import { Badge } from "march/ui"

// The support assistant of a cargo company: the real-life use of AiChat.
// A real assistant does more than write text: it looks things up (tool calls), shows where facts come from (sources)
// and thinks before it answers (reasoning). `respond` streams all of these as chunks:
// - "text" or { text }: a piece of the Markdown answer
// - { reasoning }: folds into "Thought for 2 s" above the answer
// - { tool: { id, name, input, status, output } }: a card with a spinner that turns into a check (merged by id)
// - { cite: { id, title, href } }: a numbered source; "[1]" in the text becomes a chip that lights its card
// march/ai's chat() streams parts in the same shape, so plugging in a real model changes only this function. Here the
// lookup is pretend (a fixed shipment) and nothing leaves the page.
//
// onFeedback adds like / dislike under answers; onChange gets the visible conversation after every change (save it to
// restore a chat later with `initial`).

const wait = (ms: number, signal: AbortSignal) => new Promise<void>((done) => { const t = setTimeout(done, ms); signal.addEventListener("abort", () => { clearTimeout(t); done() }, { once: true }) })

async function* support({ messages, signal }: AiRespondContext): AsyncGenerator<AiChatChunk> {
  const q = messages[messages.length - 1]?.content ?? ""
  const code = q.match(/\b\d{6}\b/)?.[0] ?? "481516"
  yield { reasoning: `Kullanıcı ${code} numaralı gönderiyi soruyor; takip sistemine bakmalıyım.` }
  await wait(400, signal)
  // the tool call: first running, then done with its output (the same id merges them into one card)
  yield { tool: { id: "track", name: "kargo_takip", input: { kod: code }, status: "running" } }
  await wait(900, signal)
  yield { tool: { id: "track", status: "done", output: { durum: "dağıtımda", sube: "Bornova", tahmini: "bugün 17.00" } } }
  yield { cite: { id: "policy", title: "Teslimat saatleri ve adres değişikliği", href: "#teslimat" } }
  const answer = `**${code}** numaralı gönderin şu an **Bornova** şubesinden dağıtıma çıktı.\n\n- Tahmini teslim: bugün 17.00\n- Evde yoksan kurye bir kez daha uğrar [1]\n\nAdresi değiştirmek ister misin?`
  for (const piece of answer.split(/(?<=\s)/)) { if (signal.aborted) return; yield piece; await wait(25, signal) }
}

export function SupportAssistant() {
  let $rated = 0
  let $count = 0
  return <div sx={{ flex: "col", gap: 2 }}>
    <Badge>{() => `Değerlendirme: ${$rated} · mesaj: ${$count}`}</Badge>
    <div style={{ blockSize: "28rem" }}>
      <AiChat respond={support} name="Kargo Asistanı" avatars density="compact"
        suggestions={[{ label: "Kargom nerede?", prompt: "481516 numaralı kargom nerede?" }, "Adresimi değiştirebilir miyim?"]}
        onFeedback={() => { $rated = $rated + 1 }} onChange={(m: AiChatMessage[]) => { $count = m.length }} />
    </div>
  </div>
}
