import { AiChat, type AiChatApi, type AiChatChunk, type AiRespondContext, type AiAttachment } from "march/app"
import { Button, Badge, CodeView } from "march/ui"
import { send, sparkles, xCircle } from "march/icons"

// AiChatLab: every AiChat prop in one place, the full-featured reference example.
// Props used: respond, initial, onChange, onFeedback, suggestions, name, model, avatars, density, texts, sendIcon,
// stopIcon, icon, code, markdown, actions, onAttach, attachments, onRemoveAttachment, onSend, api, disabled, jump,
// color, motion, class.
// Use it to look up a prop and as the fixture AiChatLab.test.tsx checks (the lab-… classes are its hooks).

// A respond that answers at once with a code block and a citation: deterministic for the tests.
async function* lab({ messages }: AiRespondContext): AsyncGenerator<AiChatChunk> {
  const q = messages[messages.length - 1]?.content ?? ""
  yield { cite: { id: "doc", title: "March docs", href: "#docs" } }
  yield `You said: ${q} [1]\n\n\`\`\`ts\nconst answer = 42\n\`\`\``
}

// The conversation to start from (`initial`, read once): a question and an answer, so the message actions show.
const START = [
  { id: "u0", role: "user" as const, content: "Hi" },
  { id: "a0", role: "assistant" as const, content: "Hello! **How can I help?**" },
]

export function AiChatLab() {
  let $files: AiAttachment[] = [{ id: "f1", name: "plan.pdf" }]
  let $sent: string[] = []
  let $feedback = ""
  let $count = 0
  let $locked = false
  let api: AiChatApi | null = null
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* api: the chat's controls from outside (send, stop, regenerate, clear, messages, busy). */}
      <Button class="lab-send" size="sm" on:click={() => api?.send("From outside")}>api.send</Button>
      <Button class="lab-clear" size="sm" variant="ghost" on:click={() => api?.clear()}>api.clear</Button>
      <Button class="lab-lock" size="sm" variant="ghost" on:click={() => { $locked = !$locked }}>Toggle disabled</Button>
      <Badge class="lab-sent">{() => `sent: ${$sent.join(" | ") || "—"}`}</Badge>
      <Badge class="lab-feedback">{() => `feedback: ${$feedback || "—"} · messages: ${$count}`}</Badge>
    </div>
    {/* The props, grouped:
        - respond (the answer hook), initial, onChange (the visible conversation), onFeedback (like / dislike).
        - suggestions (starter prompts), name, model (a slot beside the name), avatars (our own nodes), density.
        - texts (every text; thought(s) words the reasoning line), sendIcon, stopIcon, icon (the empty state's).
        - code: our own drawing of fenced code blocks, here a CodeView without its toolbar (source is an accessor
          while it streams); markdown: options of the safe renderer (newTab opens links in a new tab).
        - actions: which message actions show; onAttach + attachments + onRemoveAttachment: files above the field.
        - onSend, api, disabled (the composer cannot send), jump (the "Jump to latest" pill), color (a theme token),
          motion ({ words, caret, enter }: each part on or off; false stops all). */}
    <div style={{ blockSize: "30rem" }}>
      <AiChat class="lab-chat" respond={lab} initial={START}
        onChange={(m) => { $count = m.length }} onFeedback={(_m, v) => { $feedback = String(v) }}
        suggestions={["Explain signals"]} name="Lab bot" model={<Badge>lab-model</Badge>}
        avatars={{ user: <span>🙂</span>, assistant: <span>🤖</span> }} density="compact"
        texts={{ placeholder: "Ask the lab", send: "Send it", stop: "Halt", copy: "Copy text", thought: (s: number) => `Mulled ${s} s` }}
        sendIcon={send} stopIcon={xCircle} icon={sparkles}
        code={(source: () => string, lang: string) => <CodeView class="lab-code" code={source} lang={lang} toolbar={false} />}
        markdown={{ newTab: true }} actions={{ copy: true, regenerate: true, edit: true, branches: true }}
        onAttach={() => { $files = [...$files, { id: `f${$files.length + 1}`, name: "notes.txt" }] }}
        attachments={() => $files} onRemoveAttachment={(a: AiAttachment) => { $files = $files.filter((f) => f.id !== a.id) }}
        onSend={(text: string) => { $sent = [...$sent, text] }} api={(a: AiChatApi) => { api = a }}
        disabled={() => $locked} jump color="brand-purple" motion={{ words: false, caret: true, enter: true }} />
    </div>
  </div>
}
