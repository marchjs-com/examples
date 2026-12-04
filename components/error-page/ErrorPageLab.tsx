import { ErrorPage } from "march/app"
import { Button, Badge } from "march/ui"
import { animate } from "march/motion"

// ErrorPageLab: every ErrorPage prop in one place, the full-featured reference example.
// Props used: kind, code (a number and false), title, text, illustration (our node and false), actions (built-in
// steps and our own node), homeHref, contactHref, onContact, onRetry, onBack, onSearch, eta, onEtaEnd, details,
// requestId, detailsOpen, texts, headingLevel, size, motion ("subtle", false and our own function), class, children.
// Use it to look up a prop and as the fixture ErrorPageLab.test.tsx checks (the lab-… classes are its hooks).

export function ErrorPageLab() {
  let $log: string[] = []
  const note = (s: string) => { $log = [...$log.slice(-2), s] }
  return <div sx={{ flex: "col", gap: 4 }}>
    <Badge class="lab-log">{() => $log.join(" · ") || "—"}</Badge>

    {/* .lab-404: the defaults of kind "404", with every step and our texts.
        - actions: the built-in steps in our order; the first one is the primary button.
        - onBack replaces history.back(); onContact turns "contact" into a button.
        - texts: our button labels. children: more content under the actions. */}
    <ErrorPage class="lab-404" kind="404" size="section" headingLevel={2} actions={["back", "home", "contact"]}
      homeHref="/start" onBack={() => note("back")} onContact={() => note("contact")} onSearch={(q: string) => note(`search ${q}`)}
      texts={{ home: "Start page", back: "Previous page", contact: "Write to us" }}>
      <small>Error pages never reload by themselves.</small>
    </ErrorPage>

    {/* .lab-500: our code and title, the details open from the start, a request id to copy, retry with a promise
        (the button is busy while it runs), and our own motion: a function that gets the drawing and the kind. */}
    <ErrorPage class="lab-500" kind="500" code={503} title="The kitchen is closed" text="Our oven broke. Try again soon."
      size="section" headingLevel={3} details="Error: oven timeout\n  at bake (kitchen.ts:12)" requestId="req-42" detailsOpen
      actions={["retry"]} onRetry={() => new Promise<void>((done) => setTimeout(() => { note("retried"); done() }, 20))}
      motion={(art: Element) => animate(art, { opacity: [0, 1] }, { duration: 300 })} />

    {/* .lab-maintenance: eta 1.5 s ahead: the countdown runs to zero and onEtaEnd fires once. code={false} hides the
        big number, illustration={false} the drawing, motion={false} keeps everything still. */}
    <ErrorPage class="lab-maintenance" kind="maintenance" code={false} illustration={false} motion={false} size="section"
      eta={Date.now() + 1500} onEtaEnd={() => note("eta end")} actions={false} />

    {/* .lab-forbidden: our own illustration (any node) and our own step next to a built-in one; motion "subtle" is the
        default (the marked parts of the drawing float a little). contactHref makes "contact" a link. */}
    <ErrorPage class="lab-forbidden" kind="forbidden" size="section" motion="subtle" contactHref="mailto:help@example.com"
      illustration={<span style={{ fontSize: "3rem" }}>🔒</span>}
      actions={["contact", <Button class="lab-own-step" variant="ghost" on:click={() => note("request access")}>Request access</Button>]} />
  </div>
}
