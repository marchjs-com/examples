// LessonComplete: a real language-learning app screen. Finishing the lesson raises the streak and bursts stars and
// stickers out of the streak badge; liking a classmate's tip bursts hearts out of the like button; sending a reply
// launches a rocket from the send button.
//
// What it shows (three ways to start a burst):
// - trigger="manual" + burst={$streak}: the burst plays each time the value changes (not on the first draw), from the
//   element it wraps — here the badge, not the button that was pressed. The meaning ("7 günlük seri") is in the text.
// - stickers: image addresses thrown along with the emoji (here a star sticker: an SVG drawing turned into a blob: address).
// - The default trigger "press": wrap the like button; its own on:click still runs at once.
// - emojiBurst(element, options) from code: no wrapper needed; it bursts from the element's centre.
// - haptic (default true): a light buzz on phones that support it; we keep it for the big moment only.
// When to use it: rewarding moments — a finished lesson, a level up, a sent message. Keep it short and rare.
import { EmojiBurst, emojiBurst } from "march/animation"
import { Button, Card, Badge, TextInput } from "march/ui"

// A star sticker drawn in code (any PNG / SVG address works).
const STAR = URL.createObjectURL(new Blob(['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7-6.2-3.6-6.2 3.6 1.4-7L2 9.3l7-.8z" fill="#ffc83d" stroke="#e09a00" stroke-width="1"/></svg>'], { type: "image/svg+xml" }))

export function LessonComplete() {
  let $streak = 6
  let $done = false
  let $likes = 12
  let $liked = false
  let $reply = ""
  let $sent: string[] = []
  // Send: burst from the pressed button (its centre), then do the real work at once; emojiBurst returns a promise
  // that resolves when the last piece is gone, which we do not need to wait for.
  const send = (e: MouseEvent) => {
    const button = e.currentTarget
    if (button instanceof Element) void emojiBurst(button, { emoji: ["🚀"], count: 6, spread: 50, distance: 90 })
    $sent = [...$sent, $reply.trim()]
    $reply = ""
  }
  return <div sx={{ flex: "col", gap: 3 }}>
    <Card title="Ders 12: Kafede sipariş" subtitle="İspanyolca · A2">
      <div sx={{ flex: "row", gap: 3 }} style={{ alignItems: "center", flexWrap: "wrap" }}>
        {/* Manual burst from the streak badge; it plays when $streak changes. */}
        <EmojiBurst trigger="manual" burst={() => $streak} emoji={["⭐", "🔥", "🏆"]} stickers={[STAR]}
          spread={360} count={24} distance={140}>
          <Badge tone="warn" size="md">{() => `🔥 ${$streak} günlük seri`}</Badge>
        </EmojiBurst>
        <Button icon="lucide:check" disabled={() => $done} on:click={() => { $done = true; $streak = $streak + 1 }}>
          {() => ($done ? "Ders tamamlandı" : "Dersi bitir")}
        </Button>
      </div>
    </Card>

    <Card title="Sınıf arkadaşından ipucu">
      <div sx={{ flex: "col", gap: 2 }}>
        <p>“Café con leche” derken “leche”yi uzatma; kısa ve net söyle.</p>
        <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
          {/* Press trigger: hearts fan upwards (the default 120° spread); no buzz for a small action. */}
          <EmojiBurst emoji={["❤️", "💖", "💕"]} count={10} haptic={false}>
            <Button size="sm" variant="ghost" icon="lucide:heart" pressed={() => $liked}
              on:click={() => { $liked = !$liked; $likes = $likes + ($liked ? 1 : -1) }}>{() => `${$likes} beğeni`}</Button>
          </EmojiBurst>
        </div>
        <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "end" }}>
          <TextInput aria-label="Yanıt" placeholder="Teşekkürler!" bind:value={$reply} />
          {/* From code: emojiBurst() on the pressed button itself (see send above), a narrow fan of rockets. */}
          <Button icon="lucide:send" disabled={() => !$reply.trim()} on:click={send}>Gönder</Button>
        </div>
        {() => $sent.map((r) => <p sx={{ text: "sm", color: "muted" }}>Sen: {r}</p>)}
      </div>
    </Card>
  </div>
}
