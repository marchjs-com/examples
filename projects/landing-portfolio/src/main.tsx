// A personal portfolio: the whole site. Projects open into their own detail page, and the clicked cover grows into the
// detail page's cover (a shared element transition); "back" shrinks it into the grid again.
//
// This is the project's entry (march.project.json › "entry"); MarchIDE renders its default export, App. The page has
// two states held in one variable, $open: the home page (hero, project grid, case studies and the lazily loaded lower
// half in more.tsx) or one project's detail page (detail.tsx). There is no router: switching is a plain reactive
// variable, so the project runs anywhere, including the IDE preview. If your site has a router, put the project id
// in the URL instead (route "/work/:id") and keep the same sharedTransition calls.
//
// Change this file to edit the hero, the order of sections or the open / back behaviour. Projects and their covers are
// in src/data/projects.tsx; skills and career in src/data/about.ts.
import "./styles.css";
import { Button } from "march/ui";
import { lazy } from "march/lazy";
import { SiteNav, Hero, SiteSection, ProjectGrid, HorizontalScroll, SiteFooter, type Project } from "march/landing";
import { sharedTransition } from "march/motion";
import { arrowRight, mail, message } from "march/icons";
import { PROJECTS, Cover } from "./data/projects.tsx";

// About, skills, career and contact load as they come near the viewport, so a long page stays light. The placeholder
// reserves about the final height, so the "#w-about" / "#w-contact" links have a target before the part arrives.
const PortfolioMore = lazy(() => import("./more.tsx"), { when: "visible", placeholder: "block", height: "120rem" })
// A project's detail page is its own part too, but it is warmed up right away (preload below), not on the first
// click: the shared transition needs the detail cover on screen in the same moment as the click, and a network
// round trip in between would break the morph.
const Detail = lazy(() => import("./detail.tsx"), { placeholder: "block", height: "40rem" })

export default function App() {
  // $-variables are March's reactive variables: reading $open inside the {() => …} block below subscribes to it, and
  // assigning it re-renders that block. null = the home page, a Project = its detail page.
  let $open: Project | null = null
  void Detail.preload()
  // Whether the contact form was sent. It lives here, not in more.tsx, so the thank-you note survives opening a
  // project and coming back (more.tsx is rebuilt when the home page comes back).
  let $sent = false
  // The cover morphs both ways because the grid cover and the detail cover share the name project-<id>.
  // sharedTransition(name, fromElement, update) runs update() (which swaps the views) and animates `from` into the
  // element carrying that name in the new view. It uses the browser's View Transitions where available and the motion
  // engine otherwise; with reduced motion, or when motion is paused globally, it just swaps the views.
  // After opening we scroll to the top, because the detail page starts there.
  const open = (p: Project, cover: Element) => { void sharedTransition(`project-${p.id}`, cover, () => { $open = p; globalThis.scrollTo?.({ top: 0 }) }) }
  // Back: the detail cover (.m-pd-cover, ProjectDetail's cover element) shrinks into its card, then the page scrolls
  // to the work section so the visitor lands where they left.
  const back = (p: Project) => { void sharedTransition(`project-${p.id}`, document.querySelector(".m-pd-cover"), () => { $open = null }).then(() => document.getElementById("w-work")?.scrollIntoView({ block: "start" })) }
  return <div class="sc-sample-page">
    {/* mode="transparent": the bar has no background over the hero. brand.sub is the small line under the name. */}
    <SiteNav mode="transparent" brand={{ name: "Deniz Arı", sub: "Tasarım · Kod" }}
      links={[{ label: "İşler", href: "#w-work" }, { label: "Hakkımda", href: "#w-about" }, { label: "Deneyim", href: "#w-career" }, { label: "İletişim", href: "#w-contact" }]}
      actions={<Button size="sm" iconEnd={arrowRight}>Birlikte çalışalım</Button>} />
    {() => {
      const p = $open
      if (p) {
        // The detail page. `next` shows the following project at the bottom ("next project"), wrapping around to the
        // first one after the last; opening it uses the same morph.
        const n = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length]!
        return <SiteSection width="wide"><Detail project={p} onBack={() => back(p)} next={{ project: n, onOpen: open }} /></SiteSection>
      }
      return <>
        {/* variant="split": text on one side, a picture on the other (stacked on small screens). The portrait is a
            generated cover here; put a Picture from march/ui in .sc-portrait for a real photo. */}
        <Hero variant="split" size="lg" eyebrow="Yeni projelere açığım" title="Ürünleri sade ve canlı yapıyorum" highlight="sade ve canlı"
          lead="Ürün tasarımcısı ve ön yüz geliştiricisi. Girişimlerle markadan koda, uçtan uca çalışıyorum."
          actions={[{ label: "İşlerime bak", href: "#w-work" as never }, { label: "İletişim", variant: "secondary" }]}
          media={<div class="sc-portrait"><Cover n={2} /></div> as Node} />
        {/* ProjectGrid: cards with cover, title, category and year, plus filter chips made from the categories
            ("Tümü" is the label of the show-all chip). With onOpen a card hands its cover element to our open();
            without onOpen the cover would open in a Lightbox instead. */}
        <SiteSection id="w-work" eyebrow="Seçilmiş işler" title="Son projeler" lead="Bir projeye tıkla: kapak, ayrıntı sayfasına doğru büyür.">
          <ProjectGrid projects={PROJECTS} onOpen={open} allLabel="Tümü" />
        </SiteSection>
        {/* HorizontalScroll: the section pins while the page scrolls down and the panels move sideways (panel sets each
            panel's width). On touch screens and with reduced motion it becomes a normal horizontal scroller with snap
            points. label names the region for screen readers. The case cards are plain markup (article + h3 + p). */}
        <SiteSection tone="muted" space="sm" eyebrow="Öne çıkanlar" title="Kısa vaka çalışmaları">
          <HorizontalScroll label="Vaka çalışmaları" panel="24rem">
            {PROJECTS.map((x, i) => <article class="sc-case"><Cover n={i} /><div><h3>{x.title}</h3><p>{x.summary}</p></div></article>)}
          </HorizontalScroll>
        </SiteSection>
        <PortfolioMore sent={() => $sent} onSent={() => { $sent = true }} />
      </>
    }}
    {/* The footer stays on both views. toTop adds a "back to top" button; copyright replaces the default line. */}
    <SiteFooter brand={{ name: "Deniz Arı", sub: "Tasarım · Kod" }} toTop social={[{ label: "E-posta", href: "#", icon: mail }, { label: "Topluluk", href: "#", icon: message }]} copyright="© Deniz Arı" />
  </div>
}
