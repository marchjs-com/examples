// InstallGuide: a real-life TerminalDemo. The "get started" section of a landing page: create a project, start the
// dev server, run the tests, all typed out in a terminal window.
//
// What it shows and why: visitors trust a tool more when they see what using it looks like. The demo starts when the
// section scrolls into view (autoplay "visible", the default), so nobody misses the beginning; the bar has play /
// pause and replay buttons and a copy button that copies only the commands, ready to paste. A fixed `height` keeps the
// page from jumping as lines appear: the screen scrolls to the end instead.
// All timing runs on March's motion engine, so the global speed and "pause all" reach it too.
import { Card } from "march/ui"
import { TerminalDemo } from "march/text"

// The session. ANSI colours: 32 is green, 36 cyan, 2 dim; 39 / 22 end them.
const STEPS = [
  { cmd: "npx march create my-app" },
  { out: ["Creating my-app…", "[ok] 12 files, ready in 1.4 s"] },
  { cmd: "cd my-app && npx march dev" },
  { out: ["\x1b[32m➜\x1b[39m  Local:   \x1b[36mhttp://localhost:5173/\x1b[39m", "\x1b[2m➜  press h for help\x1b[22m"], wait: 1200 },
  { cmd: "npm test" },
  { out: ["[info] 24 tests in 6 files", "[warn] 1 test skipped (flaky network mock)", "[ok] 23 passed in 2.1 s"] },
]

export function InstallGuide() {
  return <Card title="Bir dakikada başla" subtitle="Kurulum, geliştirme sunucusu ve testler">
    <div sx={{ p: 3 }}>
      {/* - title: the window bar's title, also the demo's accessible name (a named group).
          - height={240}: a fixed height; the screen scrolls to the newest line.
          - lineDelay / stepDelay: the pause between output lines and after each step, ms.
          - controls and copy are on by default (play / pause, replay, copy commands); chrome draws the three dots. */}
      <TerminalDemo title="~/projeler — zsh" steps={STEPS} height={240} lineDelay={120} stepDelay={500} />
    </div>
  </Card>
}
