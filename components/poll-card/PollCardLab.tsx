// PollCardLab: the full-featured PollCard example; it uses every prop at least once.
//
// Props shown here: question, options, voted, setVoted (through bind:voted), onVote, multiple, changeable, results,
// closed, endsAt, correct, author, anonymous, voters, color, footer, labels, motion, reveal and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// PollCardLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
//
// Animation: the first card uses its own reveal (a "pop" per bar); the second turns motion off.
import { PollCard, Button } from "march/ui"

export function PollCardLab() {
  let $voted: string[] = []
  let $log = ""
  let $closed = false
  const options = [{ id: "a", label: "Sabah", votes: 4, voters: [{ name: "Ali" }] }, { id: "b", label: "Akşam", votes: 6 }]
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The first card:
        - question, options (with voters), bind:voted (your vote), onVote (logged here).
        - multiple={false}: one tap votes. changeable: "Oyu değiştir" after voting. results="after-vote".
        - closed: switched by the button below. endsAt: an end time. author / anonymous: the head and the status line.
        - voters: avatars on the bars. color: the bar colour. footer: under the card. labels: own texts.
        - reveal="pop": each bar pops when the results show. class: on the root. */}
    <PollCard class="lab-poll" question="Toplantı ne zaman?" options={options} bind:voted={$voted} onVote={(ids: readonly string[]) => $log = ids.join(",")}
      multiple={false} changeable results="after-vote" closed={$closed} endsAt={new Date(Date.now() + 3_600_000)} author={{ name: "Ece" }}
      anonymous voters color="brand-orange" footer={<span>Ekip anketi</span>} labels={{ change: "Değiştir", final: "Sonuçlar kesin", anonymous: "Gizli" }}
      reveal="pop" />
    {/* The second card: a quiz (correct), results always shown, motion off. */}
    <PollCard class="lab-quiz" question="2 + 2 = ?" options={[{ id: "x", label: "4", votes: 3 }, { id: "y", label: "5", votes: 1 }]} correct="x"
      results="always" motion={false} />
    <Button size="sm" variant="ghost" class="lab-close" on:click={() => $closed = !$closed}>Oylamayı kapat / aç</Button>
    <span class="lab-log" sx={{ text: "sm", color: "muted" }}>{$log}</span>
  </div>
}
