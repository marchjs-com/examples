import { Teleprompter } from "march/capture"

// ReadMe: a script that scrolls by itself. Press Play (or Space): the text moves past the reading line at reading
// speed and the paragraph at the line lights up. Lines in [brackets] are scene notes: shown, never read out.
export function ReadMe() {
  const script = "Hi, I am Ada.\n\n[look at the camera]\n\nToday I will show you three things.\n\nLet's go!"
  return <div style={{ height: "18rem" }}><Teleprompter text={script} /></div>
}
