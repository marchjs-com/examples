import { SpeedControl, PlayButton, TimeDisplay, Seekbar } from "march/player"
import { mediaPlayer } from "march/av"
import { Card } from "march/ui"

// AudiobookPlayer: the speed control of an audiobook app.
// The player bar has a small "1x" button; clicking it opens a popover with the speed presets, the pitch switch and the
// "smart speed" switch (skip silences). The "<" and ">" keys step through the speeds. The card subtitle tells whether
// smart speed is on.
// Use this pattern in a player bar where space is tight: the compact form costs one button until the user needs more.
export function AudiobookPlayer() {
  // A headless 21 second player standing in for the book; in your app pass the real player.
  const player = mediaPlayer(null, { duration: 21, manager: false })
  // Mirrors the smart-speed switch so the subtitle can react to it.
  let $skip = false
  return <Card title="Bölüm 3: Deniz feneri" subtitle={() => ($skip ? "Akıllı hız: sessizlikler atlanıyor" : "Anlatan: Selin")}>
    <div sx={{ flex: ["row", "center"], gap: 2 }}>
      {/* The usual bar: play, a seekbar that takes the free space, and the time. */}
      <PlayButton player={player} />
      <div sx={{ flex: "grow" }}><Seekbar player={player} /></div>
      <TimeDisplay player={player} />
      {/* compact: one trigger button instead of the full row of presets. bind:smartSpeed keeps the switch in $skip.
          labels is translated into Turkish ("Hız" speed, "Oynatma hızı" playback speed, "Hazır hızlar" preset speeds,
          "Yavaşlat" slower, "Hızlandır" faster, "Perdeyi koru" keep pitch, "Akıllı hız" smart speed, "Sessizlikleri
          atlar" skips silences). */}
      <SpeedControl player={player} compact bind:smartSpeed={$skip}
        labels={{ speed: "Hız", title: "Oynatma hızı", presets: "Hazır hızlar", slower: "Yavaşlat", faster: "Hızlandır", preservePitch: "Perdeyi koru", smartSpeed: "Akıllı hız", smartHint: "Sessizlikleri atlar" }} />
    </div>
  </Card>
}
