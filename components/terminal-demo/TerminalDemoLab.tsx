// TerminalDemoLab: the full-featured TerminalDemo example; it uses every prop at least once.
//
// Props shown here: steps, prompt, title, speed, lineDelay, stepDelay, autoplay, loop, controls, copy, chrome, height,
// onDone, labels, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// TerminalDemoLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { TerminalDemo } from "march/text"

// Two sessions the Lab switches between; a new session plays again once the demo has played.
const TESTS = [
  { cmd: "npm test" },
  { out: ["[info] 18 tests in 4 files", "[ok] 18 passed in 1.2 s"] },
]
const BUILD = [
  { cmd: "npx march build", prompt: "build ❯" },
  { out: ["\x1b[36mdist/index.js\x1b[39m  9.8 KB", "[warn] 1 chunk over 10 KB", "[ok] built in 640 ms"] },
]

export function TerminalDemoLab() {
  // One signal per control: which session, fast or slow typing, looping, motion, and onDone's counter.
  let $build = false
  let $fast = false
  let $loop = false
  let $motion = true
  let $done = 0
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $build = !$build}>{() => ($build ? "Test oturumu" : "Derleme oturumu")}</Button>
      <Button size="sm" on:click={() => $fast = !$fast}>{() => ($fast ? "Yavaş yaz" : "Hızlı yaz")}</Button>
      <Button size="sm" on:click={() => $loop = !$loop}>{() => ($loop ? "Döngüyü durdur" : "Döngü")}</Button>
      <Button size="sm" on:click={() => $motion = !$motion}>{() => ($motion ? "Hareketi kapat" : "Hareketi aç")}</Button>
    </div>
    {/* The visible output of onDone's counter and the typing speed. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `Biten oturum: ${$done} · hız: ${$fast ? 15 : 60} ms/harf`}</p>
    {/* The props, group by group:
        - class: our class (used by the tests).
        - steps: { cmd, out, wait, prompt }; an accessor, so the Lab switches sessions. A step's own `prompt` wins
          over the demo's `prompt` ("❯" here).
        - title: the window bar's title. labels.region: the group's accessible name (default: the title).
        - speed / lineDelay / stepDelay: ms per typed character, between output lines, after each step; accessors.
        - autoplay={false}: waits for the play button ("visible", the default, starts in view; "mount" at once).
        - loop: start again after a hold (true: 2.4 s, or ms).
        - controls / copy / chrome: play-pause and replay buttons, the copy-commands button, the three dots.
        - height: a fixed height in px; the screen scrolls to the end.
        - onDone: runs after each finished run. labels: every text of the bar's buttons.
        - motion: checked when a run starts; false (or reduced motion) shows the whole session at once. */}
    <TerminalDemo class="lab-td" steps={() => ($build ? BUILD : TESTS)} prompt="❯" title="lab — bash"
      speed={() => ($fast ? 15 : 60)} lineDelay={() => ($fast ? 30 : 90)} stepDelay={() => ($fast ? 150 : 400)}
      autoplay={false} loop={() => ($loop ? 1500 : false)} controls copy chrome height={180}
      onDone={() => $done++} motion={() => $motion}
      labels={{ region: "Laboratuvar terminali", play: "Oynat", pause: "Duraklat", replay: "Baştan oynat", copy: "Komutları kopyala" }} />
  </div>
}
