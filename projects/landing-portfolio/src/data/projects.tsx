// The portfolio's projects and their generated covers. Sample content: the studios and products are made up.
//
// A Project (march/landing) has an id (used in the shared transition name project-<id>, so keep it unique and
// URL-safe), a title, a category (ProjectGrid builds its filter chips from the categories), a year, a one-line summary
// and a cover. When you have real work, replace the cover getter with an image: cover: { src: "/work/aurora.jpg",
// alt: "…", width: 1600, height: 1000 } (the size reserves space so nothing jumps while it loads).
// This file is .tsx because the covers are JSX.
import type { Project } from "march/landing";

// Six colour pairs of the cover art (.sc-cover.a1 … .a6 in styles.css), chosen by index.
const ART = ["a1", "a2", "a3", "a4", "a5", "a6"]
/** A generated cover: layered shapes in theme colours (no image request). aria-hidden: it is decoration. */
export const Cover = (p: { n: number }) => <div class={`sc-cover ${ART[p.n % ART.length]}`} aria-hidden="true"><i /><i /><i /></div>

// A cover is a DOM node, and a node lives in one place only. That is why `cover` is a getter: each read makes a new
// node, so the grid, the case-study strip and the detail page can show the same project at the same time (one shared
// node would leave an empty box behind).
const WORK = [
  { id: "aurora-bank", title: "Aurora Bank", category: "Marka", year: 2026, summary: "Yeni kimlik ve web sitesi." },
  { id: "kite-app", title: "Kite uygulaması", category: "Uygulama", year: 2026, summary: "Seyahat planlayıcı, iOS ve Android." },
  { id: "lumen", title: "Lumen panosu", category: "Web", year: 2025, summary: "Gerçek zamanlı analitik." },
  { id: "orbit", title: "Orbit konferansı", category: "Marka", year: 2025, summary: "Etkinlik kimliği ve hareket." },
  { id: "pinecrest", title: "Pinecrest mağaza", category: "Web", year: 2024, summary: "E-ticaret yeniden tasarımı." },
  { id: "quanta", title: "Quanta sağlık", category: "Uygulama", year: 2024, summary: "Hasta takip uygulaması." },
]
export const PROJECTS: Project[] = WORK.map((p, i) => ({ ...p, get cover() { return <Cover n={i} /> as Node } }))
