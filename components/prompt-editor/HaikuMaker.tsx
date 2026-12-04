import { PromptEditor, type PromptRunContext } from "march/app"

// A haiku prompt: the creative, minimal use of PromptEditor.
// Type a {{variable}} anywhere in the prompt and it turns into a chip, with a field for it in the Variables panel.
// "{{season:autumn}}" gives the variable an inline default. Run (or Ctrl+Enter) fills the prompt with the values and
// hands it to `run`, which here is our own tiny "model": it builds three lines from the values, streamed word by
// word. No model and no network: in an app `run` calls yours (march/ai's chat(), your server…) with the same input.

async function* haiku({ vars, signal }: PromptRunContext) {
  const lines = [`${vars.season ?? "autumn"} wind is blowing`, `over the quiet ${vars.place ?? "harbour"}`, "a gull keeps its course"]
  for (const word of lines.join(" /\n").split(/(?<=\s)/)) {
    if (signal.aborted) return
    yield word
    await new Promise((r) => setTimeout(r, 70))
  }
}

export function HaikuMaker() {
  // systemSection={false}: only the user section; rows={2}: a short field.
  return <PromptEditor user="Write a haiku about {{place}} in {{season:autumn}}." systemSection={false} rows={2}
    vars={{ place: "Kordon" }} run={haiku} />
}
