import { BroadcastStudio } from "march/capture"

// TinyStudio: a live studio with the default scenes (camera, screen + camera, screen, everyone). Press 1–4 to put a
// scene in Preview and Enter (or Take) to send it to Program; Record keeps the program as a file.
// demo draws every source, so the example runs anywhere; without it the camera opens on "Start studio".
export function TinyStudio() {
  return <BroadcastStudio demo title="My first show" />
}
