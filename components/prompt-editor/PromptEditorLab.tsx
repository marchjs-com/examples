import { PromptEditor, fillPrompt, promptVariables, type PromptRunContext, type PromptValue } from "march/app"
import { Badge } from "march/ui"
import { animate } from "march/motion"

// PromptEditorLab: every PromptEditor prop in one place, the full-featured reference example.
// Props used: user / setUser, system / setSystem, systemSection, vars / setVars, variables, templates, active /
// setActive, onPick, onSave, onRename, run, variants, diff, countTokens (ours and false), onRunEnd, rows, mono, labels,
// motion (our own function and false), readonly, class. Helpers: promptVariables, fillPrompt.
// Use it to look up a prop and as the fixture PromptEditorLab.test.tsx checks (the lab-… classes are its hooks).

// A run that answers at once: each column says which variant it is, so the test knows what to expect.
async function* echo({ user, variant }: PromptRunContext) { yield `${variant.label}: ${user}` }

export function PromptEditorLab() {
  let $user = "Hello {{name}}, you are {{age:30}}. VIP: {{vip}}"
  let $system = "Be kind."
  let $vars: Record<string, PromptValue> = { name: "Ada" }
  let $active: string | null = null
  let $log: string[] = []
  const note = (s: string) => { $log = [...$log.slice(-3), s] }
  // the helpers on their own: the variables a text has, and the text filled with values
  const found = promptVariables($user).map((v) => v.name).join(",")
  const filled = fillPrompt("Hi {{name}}", { name: "Grace" })
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Badge class="lab-helpers">{`${found} · ${filled}`}</Badge>
      <Badge class="lab-log">{() => $log.join(" · ") || "—"}</Badge>
    </div>
    {/* .lab-full: every prop. countTokens: our estimate (one token per word); labels: our texts, count(chars,
        tokens) words the counter; motion: our own entrance for chips, variable rows and columns. */}
    <PromptEditor class="lab-full"
      user={$user} setUser={(v: string) => { $user = v }} system={$system} setSystem={(v: string) => { $system = v }}
      vars={$vars} setVars={(v: Record<string, PromptValue>) => { $vars = v }}
      variables={{ vip: { default: false, label: "VIP customer" }, name: { hint: "The first name" } }}
      templates={[{ id: "t1", name: "Greeting", user: "Hi {{name}}" }]} active={$active} setActive={(id: string | null) => { $active = id }}
      onPick={(t) => note(`pick ${t.id}`)} onSave={(t) => note(`save ${t.name}`)} onRename={(t, name) => note(`rename ${t.id} ${name}`)}
      run={echo} variants={[{ id: "a", label: "A" }, { id: "b", label: "B" }]} diff
      countTokens={(text: string) => text.split(/\s+/).filter(Boolean).length} onRunEnd={(out) => note(`done ${Object.keys(out).join("+")}`)}
      rows={3} mono labels={{ run: "Go", save: "Keep", variables: "Fields", count: (c: number, k: number) => `${c} chars / ${k} words` }}
      motion={(el: HTMLElement) => animate(el, { opacity: [0, 1] }, { duration: 120 })} />

    {/* .lab-still: read-only sections, no system section, no counter, no motion, one output column. */}
    <PromptEditor class="lab-still" user="Fixed {{topic:weather}}" systemSection={false} readonly countTokens={false} motion={false} run={echo} />
  </div>
}
