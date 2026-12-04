import { FlashReport } from "march/library"
import { testFrames } from "./testClip.ts"

// StrobeCheck: the creative-simple FlashReport example, checking a canvas animation for flashes without playing it.
// What it shows: the smallest FlashReport. A short animation (three seconds with a deliberate black-and-white strobe in
// the middle second) is drawn frame by frame into a list of pictures. The pictures are never shown on screen; the
// component analyses them and shows only the result: a risk strip that fills in green, amber or red while the analysis
// sweeps, and a status line with the peak number of flashes per second.
// Props shown here: frames (the list of ImageData pictures to check) and fps (how many of them make one second).
// How to use it as a reference: render your own animation into ImageData frames, pass them with the frame rate they
// were made at, and you get a report. Add onReport to act on the result (see UploadReview).
export function StrobeCheck() {
  // frames: the pictures to analyse. fps={30}: 30 pictures are one second of the animation, so flashes per second are
  // counted correctly. Everything else is the default: it checks as soon as it appears, shows the strip and the live
  // status, and lists hints if the result is risky.
  return <FlashReport frames={testFrames()} fps={30} />
}
