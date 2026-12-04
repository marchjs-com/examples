// TripPlanner: the real-life PollCard example.
//
// What it shows: friends plan a weekend. The first card picks the dates (several answers allowed, then "Oy ver"), with
// voter avatars on each bar and an end time. The second card is a quiz for the road: answer once and the right
// answer turns green.
// When to use this pattern: group decisions in a chat or a community: dates, places, which film. Keep your vote in a
// signal (bind:voted) to show it elsewhere, and send it to your server in onVote.
//
// Optimistic votes: the bars move at once; if onVote returns a rejected promise, PollCard rolls the vote back. Here the
// "server" accepts after half a second.
//
// Animation: bars grow and percents roll on the motion engine; reduced motion and "Stop all" apply.
// Accessibility: with `multiple` the answers are checkboxes; the status line (total, end time) is a polite live region.
import { PollCard } from "march/ui"

const friends = [{ name: "Ayşe" }, { name: "Mert" }, { name: "Can" }, { name: "Ece" }]

export function TripPlanner() {
  let $mine: string[] = []
  let $quiz: string[] = []
  const dates = [
    { id: "d1", label: "12–13 Nisan", votes: 3, voters: friends.slice(0, 3) },
    { id: "d2", label: "19–20 Nisan", votes: 2, voters: friends.slice(2) },
    { id: "d3", label: "26–27 Nisan", votes: 1, voters: friends.slice(1, 2) },
  ]
  // A server stand-in: accept the vote after 500 ms.
  const send = (ids: readonly string[]) => new Promise((ok) => setTimeout(ok, 500))
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* multiple: checkboxes + a Vote button. endsAt: "Ends in 2 days"; when the time passes the card closes by itself.
        author: who asked, shown above the question. */}
    <PollCard question="Kamp için hangi hafta sonu?" options={dates} multiple bind:voted={$mine} onVote={send}
      endsAt={new Date(Date.now() + 2 * 86_400_000)} author={{ name: "Ayşe" }} />
    {/* correct: a quiz. Your answer is final and the right one is marked. results="always": bars from the start. */}
    <PollCard question="Türkiye'nin en yüksek dağı hangisi?" bind:voted={$quiz} correct="agri" results="always" color="brand-green"
      options={[{ id: "erciyes", label: "Erciyes", votes: 4 }, { id: "agri", label: "Ağrı Dağı", votes: 9 }, { id: "uludag", label: "Uludağ", votes: 2 }]} />
  </div>
}
