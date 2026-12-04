// CoffeeMachine: a creative, simple TerminalDemo. A pretend command-line coffee machine that brews a cup, forever.
//
// What it shows and why: a terminal that types its own commands is a fun way to show a tool at work. Each step is a
// typed command (`cmd`) or printed output (`out`); output understands ANSI colours ("\x1b[33m…\x1b[39m" is yellow)
// and the tags [ok], [warn], [err] and [info]. `loop` starts the session again after a pause.
// Screen readers get the whole session once as plain text (no letter by letter); with reduced motion (or
// motion={false}) the whole session is shown at once.
import { TerminalDemo } from "march/text"

export function CoffeeMachine() {
  return <div sx={{ p: 3 }} style={{ maxWidth: "34rem" }}>
    {/* - title: the window bar's title. prompt: the sign before each command ("$" by default).
        - steps: commands and output in order; `wait` is the pause after a step in ms.
        - loop={3000}: hold the finished session for 3 s, then play it again.
        - speed: ms per typed character (lower is faster). */}
    <TerminalDemo title="mutfak — kahve-cli" prompt="☕" loop={3000} speed={55} steps={[
      { cmd: "kahve yap --sert --şekersiz" },
      { out: ["[info] Çekirdekler öğütülüyor…", "[info] Su 92 dereceye ısıtıldı"], wait: 600 },
      { out: "\x1b[33m▓▓▓▓▓▓▓▓░░\x1b[39m demleniyor %80", wait: 700 },
      { out: ["[warn] Süt bitmek üzere", "[ok] Kahven hazır, afiyet olsun!"] },
    ]} />
  </div>
}
