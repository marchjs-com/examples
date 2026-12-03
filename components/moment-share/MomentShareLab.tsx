import { MomentShare, PlayButton, seekToMoment } from "march/player"
import { mediaPlayer, formatTime } from "march/av"
import { link } from "march/icons"

// MomentShareLab: every MomentShare prop in one place, so you can see what each one changes and copy the line you
// need. MomentShare builds a link to a moment ("play from 1:23") and lets the user copy it, share it with the system
// share sheet, or show it as a QR code. Use it on any player where people say "listen to this part".
//
// Props shown below: player, time, url, title, text, startAt (bind), onStartAtChange, pick, copy, native, qr, inline,
// trigger, icon, placement, format, motion, labels, onShare, class; and the helper seekToMoment.
export function MomentShareLab() {
  // A virtual 4000-second player, so the lab has a clock without any audio file.
  const player = mediaPlayer({ src: "demo:lab", title: "Lab kaydı" }, { duration: 4000 })
  // seekToMoment is the receiving side: given a link with #t=..., it moves the player to that time. A visitor who
  // opens a shared link would hit exactly this call on page load.
  seekToMoment(player, "https://ornek.test/lab#t=1:02:03")
  // Reactive state: whether the link carries the moment (bound to the switch) and a log of the last event.
  let $start = true
  let $log = ""
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      <PlayButton player={player} size="sm" />
      {/* The player's current time, shown through formatTime ("1:02:03" after seekToMoment ran). */}
      <span class="lab-now">{() => formatTime(player.time())}</span>
      {/* 1. The popover version: a trigger button that opens the panel.
          - player: the time to share is the player's current time. url / title / text: the address the link points to
            and the texts for the share sheet ("Buradan dinle" = "listen from here").
          - trigger: the button's text, icon: its icon (an icon from march/icons), placement: where the panel opens
            relative to the button.
          - native={false}: never use the system share sheet, so the panel's own buttons are used.
          - onShare(url, how) runs after a copy or share; how says which one. */}
      <MomentShare class="lab-pop" player={player} url="https://ornek.test/lab" title="Lab kaydı" text="Buradan dinle" trigger="Paylaş" icon={link}
        placement="bottom-end" native={false} onShare={(url: string, how: string) => { $log = `${how}: ${url}` }} />
    </div>
    {/* 2. The inline version: the panel is always open, with no player at all.
        - inline: draw the panel in place instead of in a popover. time={83}: the moment to share, fixed at 83 seconds
          (no player needed). The url already has an old #t=0:10, which the panel replaces.
        - bind:startAt: keeps $start in step with the "start at this time" switch; onStartAtChange reports each change.
        - pick: show the time field so the user can type another moment ("1:23" or "2:05"). copy: show the copy
          button. qr: a function that returns your own node for the final link (a real app would draw a QR code).
        - motion={false}: no animation. format: how a time is written on the clock (here seconds, "83 sn").
        - labels: every text of the panel; the Turkish strings are shown to the user ("Bu anı gönder" = "send this
          moment", "Kopyala" = "copy", "Tamam" = "done", "Gönder…" = "share...", "Örnek: 1:23" = "example: 1:23"). {0}
          is replaced by the time. */}
    <MomentShare class="lab-inline" inline time={83} url="https://ornek.test/bolum/4#t=0:10" bind:startAt={$start} onStartAtChange={(on: boolean) => { $log = on ? "an açık" : "an kapalı" }}
      pick copy qr={(url: string) => <small class="lab-qr">QR: {url}</small>} motion={false}
      format={(s: number) => `${Math.floor(s)} sn`}
      labels={{ title: "Bu anı gönder", startAt: "{0} anından", time: "Zaman", link: "Adres", copy: "Kopyala", copied: "Tamam", share: "Gönder…", invalid: "Örnek: 1:23" }} />
    {/* The state log: "an var" / "an yok" means the moment is on / off; then the last share or switch event. */}
    <small class="lab-log">{() => `${$start ? "an var" : "an yok"} · ${$log}`}</small>
  </div>
}
