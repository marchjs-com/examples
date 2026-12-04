import { TimeTracker, type TimeEntry } from "march/time"

// A reading log: which book did you read, and for how long? The week bars grow a little every evening.
// It is TimeTracker at its most minimal: no projects, no manual entries, our own words for the buttons.
// Use it like this for any personal habit you want to time: practising an instrument, a language, a hobby.

export function ReadingLog() {
  // The data is plain JSON in a signal: [{ id, description, project, start, end }] with epoch ms, `end: null` while an
  // entry runs. bind:entries reads and writes it; keep it wherever you like (localStorage, a server).
  let $reads: TimeEntry[] = []
  // TimeTracker props:
  // - bind:entries: the list above.
  // - manual={false}: hides "Add entry"; every read is timed live with the start / stop button.
  // - labels: our own texts (placeholder, start, stop, the week heading, the empty state). Every text is replaceable.
  // - No `projects`: the project picker and the coloured dots stay away.
  // Keyboard: Enter in the description field starts the timer.
  // Motion: a new row rises in and the week bars grow to the new total; motion={false} turns both off.
  return <TimeTracker bind:entries={$reads} manual={false}
    labels={{ placeholder: "Hangi kitabı okuyorsun?", start: "Okumaya başla", stop: "Ayracı koy", week: "Bu haftaki okuma", empty: "Rafta bekleyen kitaplar var" }} />
}
