// A neutral demo picture drawn with markup: a product screen (MockApp), used by the before / after comparison of main.tsx.
//
// It stands in for a screenshot so the project needs no image files and makes no image request. When you have real
// artwork, replace <MockApp /> with a Picture from "march/ui" (e.g. <Picture src="/shot.png" alt="…" />). Its look
// is in styles.css (.sc-mock…).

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
