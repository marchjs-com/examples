# landing-slides: presentation

A five-slide presentation that runs in the browser, built from `Presentation`, `Slide` and `Appear`
(`march/landing`). It is the same deck as marchjs.com › Örnek uygulamalar › Sunum, as a standalone multi-file project.

What it shows:

- keyboard (← → Page Up / Down, Space, Home / End), wheel, swipe and button navigation with a slide transition
- bullets that appear one per step (`Appear`)
- title, split and centred layouts, brand and inverse tones, an animated mesh background (`Overlay`)
- a number that counts up when its slide is shown (`Counter start="now"`)
- the slide number in the query string (`?slide=3`), so a link opens the same slide
- a speaker view with the current and next slide, notes and a timer; decks with the same `sync` name stay in step
  across tabs
- full screen (`F`) and print (every slide on its own page, all steps shown)

## Files

```
march.project.json      name, title, entry, the blocks and features of the project
src/main.tsx            the page (entry): title, the deck wired to the query string, the speaker view switch
src/styles.css          the page around the deck, slide type sizes, the product mock
src/data/slides.tsx     the five slides (DemoSlides)
src/data/demo-kit.tsx   MockApp, a product screen drawn with markup (used on the split slide)
```

## Adapting it

- **Slides**: edit `src/data/slides.tsx`. Each `<Slide>` takes `layout`, `tone`, `notes` and `background`; wrap list
  items in `<Appear>` to reveal them step by step.
- **Transition**: `transition` on `Presentation` in `src/main.tsx`: `"slide"`, `"fade"`, `"zoom"`, `"none"` or your own
  `(incoming, outgoing, direction) => void`. Reduced motion swaps slides without animation.
- **Where the slide number lives**: `query()` / `setQuery()` from `march/router`. Use a plain signal instead if the
  deck should not touch the address.

## Changed from the marchjs.com page

- The speaker view: on marchjs.com the speaker button (and the `P` key) opened `/sites/slides?presenter=1` in a second
  window. A project has no such page and a preview frame cannot open itself in a new window, so `presenterUrl` is not
  set (the deck's own speaker button and `P` key are therefore absent). Instead a button under the deck switches the
  same deck between the audience view and the speaker view (`?presenter=1` in the project's query string). The help
  line under the deck says so. To get the two-window setup back on your own site, pass
  `presenterUrl="/your-deck?presenter=1"`; the `sync` name keeps both windows on the same slide.
- The `sync` channel name is `landing-slides` instead of the site's `showcase`.

## Running

Open the project in MarchIDE (layout: `project`); the preview renders `src/main.tsx` with its own in-memory router, so
`?slide=` and `?presenter=` work there too (the address bar is just not visible).
