// PizzaVote: the creative-but-minimal PollCard example.
//
// What it shows: the office votes for Friday's pizza. Tap an answer: the choices turn into bars that grow to their
// share while the percents roll up. Then the "office" keeps voting (a vote every two seconds), so you can watch the
// bars glide and the leader change.
// When to use this pattern: a quick poll whose numbers change live. PollCard reads `options` live: give it a new array
// and the bars move to the new shares.
//
// Animation: the bars grow with a stagger on the first show and glide on later changes, the card bounces softly when
// your vote lands; all on the motion engine (reduced motion: no movement).
// Accessibility: the answers are a radio group named by the question; arrow keys move, Enter or Space votes.
import { PollCard } from "march/ui"
import { onCleanup } from "march"

export function PizzaVote() {
  let $options = [
    { id: "marg", label: "Margarita", votes: 5, emoji: "🍅" },
    { id: "sucuk", label: "Sucuklu", votes: 7, emoji: "🌶️" },
    { id: "mantar", label: "Mantarlı", votes: 3, emoji: "🍄" },
  ]
  // Someone else votes every two seconds: one more vote on a random answer, as a live channel would send it.
  const timer = setInterval(() => {
    const i = Math.floor(Math.random() * $options.length)
    $options = $options.map((o, j) => (j === i ? { ...o, votes: o.votes + 1 } : o))
  }, 2000)
  // Stop the timer when the example is removed (MarchIDE re-runs it on every save).
  onCleanup(() => clearInterval(timer))
  return <div sx={{ p: 3 }}>
    {/* Without `voted`, PollCard keeps your vote itself; results show after you vote (results="after-vote"). */}
    <PollCard question="Cuma pizzası hangisi olsun?" options={$options} />
  </div>
}
