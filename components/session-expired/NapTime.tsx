// NapTime: the smallest useful SessionExpired — a little app that "falls asleep" and wakes up when you sign in again.
//
// What it shows:
// - `look="inline"` draws the screen as a card in the flow (the other looks are a full page and an overlay dialog).
// - `illustration` replaces the drawing with any node; here a sleeping face. Your node can opt into the same gentle
//   loops as the built-in drawings: give a part `data-m-move="bob"` (or drift, blink, float…).
// - `labels` gives it our own words; `onSignIn` is the only action (here it simply wakes the app).
// When to use it: any screen that must say "you are signed out" in its own voice.
import { Button } from "march/ui"
import { SessionExpired } from "march/guide"

export function NapTime() {
  // Awake or asleep: the whole example is this one signal.
  let $asleep = false
  return <div sx={{ flex: "col", gap: 2, p: 3 }}>
    {() => ($asleep
      // Asleep: the card. motion "subtle" (the default) makes the marked part bob and the lines rise in; reduced
      // motion keeps everything still.
      ? <SessionExpired look="inline"
          illustration={<span data-m-move="bob" style={{ fontSize: "3.5rem", display: "inline-block" }}>😴</span>}
          labels={{ title: "Uygulama uyudu", text: "Bir süre kimse dokunmayınca uyuyakaldı. Uyandırmak için giriş yapın.", signIn: "Uyandır" }}
          onSignIn={() => { $asleep = false }} />
      : <div sx={{ flex: "col", gap: 2 }}>
          <p sx={{ color: "muted" }}>Uygulama uyanık. Uyutup kartı görün.</p>
          <Button size="sm" on:click={() => { $asleep = true }}>Uyut</Button>
        </div>)}
  </div>
}
