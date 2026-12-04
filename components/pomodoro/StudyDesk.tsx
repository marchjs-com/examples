import { Pomodoro } from "march/time"
import { Card, toast } from "march/ui"

// A HADİ Ankara study meetup during exam week (ODTÜ library, 3rd floor): everyone works in the same Pomodoro rhythm.
// The task field holds the subject, the day's focus total is kept, and when a phase runs out a toast says what comes
// next. Pomodoro plays no sound itself: `onAlert` is the moment for your sound or notification.
// Use this composition when the timer belongs to a bigger screen (a study room, a focus app) that keeps the data.

export function StudyDesk() {
  // The data lives here, not in the timer: bind:task and bind:focusToday read and write these signals. In a real app
  // you would store `$today` per day (localStorage, your server) and start from the stored value.
  let $task = "Lineer cebir: özdeğerler"
  let $today = 85 * 60000
  // Pomodoro props:
  // - No lengths: the classic 25 / 5 / 15 minutes and a long break after every 4 focus sessions.
  // - bind:task: the task field edits `$task`; bind:focusToday: running focus adds to `$today` every second.
  // - autoStartBreaks: a break starts by itself when a focus session ends (focus still waits for a press).
  // - onAlert(phase, next): called when a phase runs out (not on skip): `phase` just ended, `next` begins.
  // Accessibility: the time is a role="timer" named "Odak: 24:13"; a new phase is announced once in a polite live region.
  return <Card title="Çalışma masası" subtitle="HADİ Ankara · ODTÜ kütüphanesi, 3. kat">
    <Pomodoro bind:task={$task} bind:focusToday={$today} autoStartBreaks
      onAlert={(p) => toast(p === "focus" ? `“${$task}” için mola zamanı` : "Molayı bitir, derse dön", { kind: "success" })} />
  </Card>
}
