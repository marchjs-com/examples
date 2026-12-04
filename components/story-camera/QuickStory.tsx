import { StoryCamera } from "march/capture"

// QuickStory: a story camera for a social app. Tap the shutter for a photo, hold it for a video (release and hold
// again to add clips), swipe the picture sideways to change the look. After a take the review screen loops it with
// Retake and Save.
// source="demo" draws a stand-in camera; remove it and the real camera opens on the first press.
export function QuickStory() {
  let $saved = ""
  return <div sx={{ flex: "col", gap: 2 }}>
    <StoryCamera source="demo" fullBleed={false} onSave={(file, meta) => { $saved = `${meta.kind}, ${Math.round(file.size / 1024)} KB` }} />
    <span sx={{ text: "sm", color: "muted" }}>{() => ($saved ? `Saved: ${$saved}` : "Nothing saved yet")}</span>
  </div>
}
