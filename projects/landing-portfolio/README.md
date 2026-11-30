# landing-portfolio: personal portfolio

A designer and front-end developer's portfolio ("Deniz Arı", made up), built from March's website blocks
(`march/landing`). It is the same site as marchjs.com › Örnek uygulamalar › Kişisel portfolyo, as a standalone
multi-file project.

What it shows:

- a transparent navigation bar and a split hero with a portrait (`SiteNav`, `Hero variant="split"`)
- a filterable project grid; clicking a project grows its cover into the project's detail page, and "back" shrinks it
  into the grid again (`ProjectGrid`, `ProjectDetail`, `sharedTransition` from `march/motion`)
- case studies on a pinned strip that moves sideways while you scroll (`HorizontalScroll`)
- a lazily loaded lower half: about with counting numbers, a skills list, a career line that fills as you scroll, and
  a contact form with a thank-you note (`StatsBand`, `FeatureGrid variant="list"`, `Roadmap`, `TextInput`, `Textarea`)
- a footer with a back-to-top button (`SiteFooter`)

## Files

```
march.project.json      name, title, entry, the blocks and features of the project
src/main.tsx            the site (entry): navigation, home page or detail page, footer; the open / back transitions
src/more.tsx            the lower half of the home page, loaded with lazy(): about, skills, career, contact form
src/detail.tsx          a project's detail page (ProjectDetail), loaded with lazy() and preloaded at start
src/styles.css          styles of the non-March pieces (covers, portrait, case cards, about, contact form)
src/data/projects.tsx   the six projects and the generated Cover art
src/data/details.tsx    the detail page content of a project (facts, story, gallery)
src/data/about.ts       the skills and the career entries
```

## Adapting it

- **Projects**: edit `src/data/projects.tsx`. Give each project a unique `id`; replace the generated cover with an
  image (`cover: { src, alt, width, height }`) when you have one. Detail texts go in `src/data/details.tsx`.
- **About, skills, career**: the about text and section headings are in `src/more.tsx`, the lists in
  `src/data/about.ts`.
- **Contact form**: `send()` in `src/more.tsx` waits 0.7 s instead of sending; put your request there.
- **Opening a project**: the home / detail switch is one reactive variable (`$open` in `main.tsx`), not a route, so
  the project needs no router. With a router, put the project id in the URL and keep the same `sharedTransition`
  calls.
- **Motion**: the cover morph uses the browser's View Transitions where available, otherwise March's motion engine;
  with reduced motion (or motion paused globally) the views just swap.

## Running

Open the project in MarchIDE (layout: `project`); the preview renders `src/main.tsx`. Links are in-page anchors or `#`
placeholders, so the site runs as is inside the preview frame.
