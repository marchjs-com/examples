import { PhotoBooth } from "march/capture"

// PartyBooth: one press, four photos with a countdown, and a printed strip with the party's name. Retake, Download
// and Share appear when the strip is ready.
// source="demo" draws a stand-in camera; remove it to use the real camera (asked on the first press).
export function PartyBooth() {
  return <PhotoBooth source="demo" shots={4} layout="strip" frame="confetti" title="Ada's party" />
}
