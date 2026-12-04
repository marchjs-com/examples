import { LivePlayer } from "march/video"

// LivePlayerLab: every LivePlayer prop in one place, so you can see what each one changes and copy the line you need.
// LivePlayer is VideoPlayer (march/player) with a LIVE badge (Badge), Go live (Button), the viewer count (CountRoll) and
// the chat (ChatThread, ChatComposer).
//
// Props shown below: src, poster, title, tracks, live, viewers, messages, onSend, chat / bind:chat, onChatChange,
// behindAt, autoplay, parts, player, labels, motion and class.
export function LivePlayerLab() {
  let $chat = true
  return <div sx={{ flex: "col", gap: 3 }}>
    <div class="lab-main">
      {/* - bind:chat: two-way; the bar button writes it. labels: every text, the viewer line a function. */}
      <LivePlayer src="/media/video.webm" title="Lab yayını" live viewers={1500} bind:chat={$chat}
        messages={[{ id: "1", text: "Merhaba", time: Date.now(), senderName: "Ada" }]} onSend={() => {}}
        labels={{ live: "YAYINDA", goLive: "Yayına dön", chat: "Sohbet paneli", viewers: (n) => `${n} izleyici` }} player={{ muted: true }} />
    </div>
    <span class="lab-state" sx={{ text: "sm", color: "muted" }}>{() => `sohbet: ${$chat}`}</span>
    <div class="lab-bare">
      {/* parts: every part can be turned off; live={false}: a recording (no badge, no Go live). */}
      <LivePlayer src="/media/video.webm" live={false} viewers={10} parts={{ viewers: false, chat: false }} player={{ muted: true }} motion={false} />
    </div>
  </div>
}
