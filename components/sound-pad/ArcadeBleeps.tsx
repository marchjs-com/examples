import { SoundPad } from "march/studio"

// ArcadeBleeps: build the sound effects of a tiny arcade game and score points for every one you try.
// SoundPad synthesizes short one-shots in the browser (march/studio/sounds: nothing downloaded, nothing licensed).
// Here four of them get game names (labels.sounds): a pop is a jump, a tick is a coin, success is a level up and error is
// a lost life. onPlay fires on every press, so the scoreboard counts jumps and coins and resets on a lost life.
// Use this pattern to let players or designers pick and tune the sounds of a game or an interactive toy.
export function ArcadeBleeps() {
  let $score = 0
  let $lives = 3
  let $last = "Bir pede basın!"
  const POINTS: Record<string, number> = { pop: 10, tick: 50, success: 500 }
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    {/* The scoreboard, in a retro monospace font. */}
    <div sx={{ flex: ["row", "center"], gap: 4 }} style={{ fontFamily: "ui-monospace, monospace", fontSize: "18px" }}>
      <span>{() => `SKOR ${String($score).padStart(5, "0")}`}</span>
      <span>{() => "♥".repeat($lives) || "OYUN BİTTİ"}</span>
      <span sx={{ text: "sm", color: "muted" }}>{() => $last}</span>
    </div>
    {/* sounds: the pads and their order. labels.sounds renames them, labels.title names the board.
        uiToggle={false} and download={false}: a player needs neither the app's UI sound switch nor a WAV file. */}
    <SoundPad sounds={["pop", "tick", "success", "error"]} uiToggle={false} download={false}
      labels={{ title: "Atari sesleri", sounds: { pop: "Zıpla", tick: "Para", success: "Seviye atla", error: "Can gitti" } }}
      onPlay={(name) => {
        if (name === "error") { $lives = $lives > 1 ? $lives - 1 : 3; if ($lives === 3) $score = 0; $last = "Ah!" }
        else { $score += POINTS[name] ?? 0; $last = `+${POINTS[name] ?? 0}` }
      }} />
  </div>
}
