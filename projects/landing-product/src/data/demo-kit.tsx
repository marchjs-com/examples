// Neutral demo pictures drawn with markup: a product screen (MockApp) and wordmark logos (Wordmark).
//
// They stand in for screenshots and partner logos so the project needs no image files and makes no image request.
// When you have real artwork, replace <MockApp /> with a Picture from "march/ui" (e.g. <Picture src="/shot.png"
// alt="…" />) wherever main.tsx and story.tsx use it, and give LogoCloud your own logo nodes. Their look is in
// styles.css (.sc-mock…, .sc-wordmark).

/**
 * A product screen drawn with markup: a sidebar, three KPI tiles, a bar chart and a list. It has no fixed size: it
 * fills its container at a 16 / 10 ratio (the `class` prop can change that, e.g. "sc-mock-sm" for 16 / 9).
 * aria-hidden: it is decoration, the text around it says what the product does.
 */
export function MockApp(props: { class?: string }) {
  // Bar heights in percent; the chart draws one bar per value through the --h custom property.
  const bars = [38, 52, 44, 61, 58, 72, 66, 81, 77, 92, 86, 98]
  return <div class={`sc-mock ${props.class ?? ""}`} aria-hidden="true">
    <div class="sc-mock-side">
      <i class="sc-mock-logo" />
      {[1, 2, 3, 4, 5].map((n) => <i class={n === 2 ? "sc-mock-nav is-on" : "sc-mock-nav"} />)}
    </div>
    <div class="sc-mock-main">
      <div class="sc-mock-top"><i class="sc-mock-search" /><i class="sc-mock-avatar" /></div>
      <div class="sc-mock-kpis">
        {["c1", "c2", "c3"].map((c) => <div class="sc-mock-kpi"><i class="sc-mock-line" /><b class={`sc-mock-num ${c}`} /><i class="sc-mock-spark" /></div>)}
      </div>
      <div class="sc-mock-chart">{bars.map((b) => <i style={{ "--h": `${b}%` }} />)}</div>
      <div class="sc-mock-rows">{[0, 1, 2].map(() => <div class="sc-mock-row"><i class="sc-mock-dot" /><i class="sc-mock-line" /><i class="sc-mock-pill" /></div>)}</div>
    </div>
  </div>
}

// The marks of the made-up communities: one SVG path each (24 × 24, drawn as a stroke). Add a name and a path to
// add a logo to the strip; every key also becomes a LogoCloud entry through LOGO_NAMES.
const MARKS: Record<string, string> = {
  "HADİ": "M4 20 L12 4 L20 20 Z",
  Northwind: "M4 12 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 M12 4 v16",
  Lumen: "M12 3 v4 M12 17 v4 M3 12 h4 M17 12 h4 M12 8 a4 4 0 1 0 0.01 0",
  Orbit: "M3 12 a9 4 0 1 0 18 0 a9 4 0 1 0 -18 0 M12 9 a3 3 0 1 0 0.01 0",
  Kite: "M12 2 L20 12 L12 22 L4 12 Z",
  Pinecrest: "M12 3 L19 14 H5 Z M12 9 L20 21 H4 Z",
  Quanta: "M5 5 h14 v14 h-14 Z M9 9 h6 v6 h-6 Z",
  Helix: "M6 3 C 18 8 6 16 18 21 M18 3 C 6 8 18 16 6 21",
}
/**
 * A neutral wordmark logo: the SVG mark plus the name. role="img" with aria-label makes the pair read as one image
 * named after the community; the visible parts are hidden from screen readers so the name is not read twice.
 */
export function Wordmark(props: { name: string }) {
  return <span class="sc-wordmark" role="img" aria-label={props.name}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={MARKS[props.name] ?? MARKS["HADİ"]} /></svg>
    <span aria-hidden="true">{props.name}</span>
  </span>
}
/** Every name that has a mark, in order (main.tsx leaves "HADİ" out of the logo strip). */
export const LOGO_NAMES = Object.keys(MARKS)
