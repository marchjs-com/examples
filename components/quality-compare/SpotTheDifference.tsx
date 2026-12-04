import { QualityCompare } from "march/library"
import { paintScene, toBlob } from "./pictures.ts"

// SpotTheDifference: the creative-simple QualityCompare example, a "find the difference" game.
// What it shows: two pictures look the same, but one star has moved. QualityCompare is used here as a game board, not
// as a quality meter: the flicker view swaps the two pictures in place (so the moving star jumps out at you; press
// Enter or Space, or tap, to swap by hand) and the difference view paints the place where they differ in red, as the answer.
// Props shown here: a and b (the two pictures), view="flicker" (the starting view), views (the switch offers only the
// two views that suit a game), suggestion={false} and meter={false} (the quality banner and the meter are hidden) and
// labels (your own names for the sides and the views).
// How to use it as a reference: copy it whenever you only need the comparison views and not the scoring around them.
export async function SpotTheDifference() {
  // Paint the scene twice, once as it is and once with one star moved, and turn both into PNG blobs.
  const [a, b] = await Promise.all([toBlob(paintScene()), toBlob(paintScene({ moved: true }))])
  // a / b: the two pictures. view="flicker": start with the swapping view. views: only flicker and diff in the switch.
  // suggestion={false}: no "same quality, smaller file" banner. meter={false}: no quality needle. labels: the side names
  // (shown on the badge that says which picture is visible) and the two view names, the "diff" one is called the answer.
  return <QualityCompare a={a} b={b} view="flicker" views={["flicker", "diff"]} suggestion={false} meter={false}
    labels={{ a: "Sol", b: "Sağ", flicker: "Göz kırp", diff: "Cevap" }} />
}
