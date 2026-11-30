// A project's detail page: ProjectDetail with the cover, facts, the story, a gallery and the "next project" link.
//
// main.tsx loads this part with lazy() and preloads it right after the page starts, before any click: the shared
// cover transition needs the detail cover on screen in the same moment as the click. Change it when the detail page
// should show other parts (links, a different gallery); the texts per project come from data/details.tsx.
import { ProjectDetail, type Project } from "march/landing";
import { details } from "./data/details.tsx";

/**
 * props.project: the opened project (from the grid).
 * props.onBack: the back button of ProjectDetail calls it; main.tsx runs the reverse morph there.
 * props.next: the following project; ProjectDetail shows it at the bottom and hands its cover to onOpen, so going on
 * to the next project morphs the same way as opening one from the grid.
 * ProjectDetail marks its cover with the shared name project-<id>, which is what sharedTransition looks for.
 */
export default function PortfolioDetail(props: { project: Project; onBack: () => void; next: { project: Project; onOpen: (p: Project, cover: Element) => void } }) {
  return <ProjectDetail project={details(props.project)} onBack={props.onBack} next={props.next} />
}
