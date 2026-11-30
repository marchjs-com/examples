// The detail page content of a project: what ProjectDetail shows beyond the grid card.
//
// details(p) takes a Project from projects.tsx and adds the fields of ProjectDetails (march/landing):
// - role, client, services: the facts column next to the story.
// - body: the story, any nodes (here two paragraphs).
// - gallery: images or nodes under the story; here three other generated covers so each project looks different.
// - links (not used here): [{ label, href }] buttons such as "Live site".
// In this sample every project shares the same story text; in a real portfolio keep a record per project id
// (e.g. const STORIES: Record<string, …> = { "aurora-bank": { … } }) and look it up here.
import type { Project, ProjectDetails } from "march/landing";
import { PROJECTS, Cover } from "./projects.tsx";

export const details = (p: Project): ProjectDetails => ({
  ...p, role: "Tasarım ve ön yüz", client: p.title, services: ["Kimlik", "Web sitesi", "Hareket"],
  body: [<p>Kısa bir keşif haftasıyla başladık: kullanıcılarla konuşup en sık yapılan üç işi belirledik.</p>, <p>Kimlik, tek bir hareket fikri üzerine kuruldu; web sitesi aynı ritmi yalnız transform ve opacity ile taşıyor.</p>],
  gallery: [<Cover n={(PROJECTS.indexOf(p) + 1) % 6} /> as Node, <Cover n={(PROJECTS.indexOf(p) + 2) % 6} /> as Node, <Cover n={(PROJECTS.indexOf(p) + 3) % 6} /> as Node],
})
