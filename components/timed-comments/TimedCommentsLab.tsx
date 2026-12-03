import { Button } from "march/ui"
import { TimedComments } from "march/player"
import type { TimedComment } from "march/ui"

// TimedCommentsLab: every TimedComments prop in one place, so you can see what each one changes and copy the line you
// need. TimedComments puts remarks on a timeline: pins at the second they refer to, a popup while playback passes
// them, and an optional field to add a new one at the current time. Use it for feedback on audio or video, or for
// annotated recordings.
//
// Props shown below: comments, time + duration + playing (instead of a player), onSeek, waveform, peaks, onAdd, add,
// me, popup, popupMs, cluster, announce, size, format, renderComment, motion, labels, class.
export function TimedCommentsLab() {
  // Reactive state: $t is the playhead in seconds, $on says whether playback is running, $list holds the comments.
  // There is no real player here, so the lab drives the clock itself through the time / playing accessors below.
  let $t = 0
  let $on = false
  let $list: TimedComment[] = [
    { id: "a", time: 10, text: "Başlangıç", name: "Ada" },
    { id: "b", time: 50, text: "Orta", name: "Bora", color: "brand-blue" },
    { id: "c", time: 51, text: "Ben de", name: "Cem" },
  ]
  // An own waveform slot: a soft band instead of peaks.
  const wave = <svg class="lab-wave" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"><rect width="100" height="24" rx="6" fill="var(--m-primary)" fill-opacity="0.2" /></svg>
  return <div sx={{ flex: "col", gap: 4 }}>
    {/* 1. The fully dressed version, driven by plain values instead of a player.
        - time / duration / playing: accessors for the playhead, the length (100 s) and the playing flag; onSeek runs
          when a pin or the track is pressed, and here it moves $t.
        - waveform: a node that replaces the drawn peaks (the band defined above).
        - add + me: show the comment field and say who writes; onAdd gets the text and the time and appends a note.
        - popup + popupMs={1500}: show a comment for 1.5 s as playback passes it. cluster={0}: never merge close pins.
        - announce: speak new popups to screen readers. size="lg": bigger pins. format: how times are written.
        - motion={false}: no animation. labels: text templates ({0}, {1}, {2} are filled in) for the accessible group
          name, the cluster pin, a single pin and the field's placeholder, plus the post button. */}
    <TimedComments class="lab-main" comments={$list} time={() => $t} duration={100} playing={() => $on} onSeek={(s: number) => { $t = s }}
      waveform={wave} onAdd={(text: string, time: number) => { $list = [...$list, { id: `n${$list.length}`, time, text, name: "Siz" }] }}
      add me={{ name: "Siz" }} popup popupMs={1500} cluster={0} announce size="lg" format={(s: number) => `${Math.round(s)} sn`}
      motion={false} labels={{ comments: "Notlar", cluster: "{1} anında {0} not", pin: "{0} ({1}): {2}", placeholder: "{0} için not…", post: "Ekle" }} />
    {/* 2. A static, grouped version: time={0} is fixed, peaks is a tiny array of bar heights, cluster={2000} merges pins
        within 2 s into one group pin (the two notes at 50 s and 51 s), add={false} removes the field, popup={false}
        turns the popups off, size="sm" shrinks it, and renderComment draws each comment with your own node. */}
    <TimedComments class="lab-group" comments={$list} time={0} duration={100} peaks={[0.2, 0.6, 0.9, 0.4]} cluster={2000} add={false} popup={false} size="sm"
      renderComment={(c: TimedComment) => <span class="lab-own">{c.name}: {c.text}</span>} />
    {/* A status line for the tests: the playhead and the number of comments. */}
    <span class="lab-state">{() => `${$t} ${$list.length}`}</span>
    {/* Starts "playback" by hand: the first press jumps to 49.5 s (just before the 50 s note) and later presses
        advance 0.7 s, so a comment popup can be seen without a real media file. */}
    <Button class="lab-play" size="sm" on:click={() => { $on = true; $t = $t < 49 ? 49.5 : $t + 0.7 }}>{() => ($on ? "Biraz ilerlet" : "49,5 sn'den çal")}</Button>
  </div>
}
