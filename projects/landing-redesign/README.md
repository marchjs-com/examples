# landing-redesign: redesign launch

A launch page for a redesign of a made-up app ("HADİ") that shows the change instead of describing it: the old and
new screens under a draggable divider. Built from March's website blocks (`march/landing`); the same page as
marchjs.com › Örnek uygulamalar › Yeniden tasarım, as a standalone multi-file project.

What it shows:

- a whole-screen comparison of the old and new app (`BeforeAfter`, 16 / 10)
- three detail comparisons, each moved differently: vertical (drag up and down), horizontal, and `follow` (the
  divider tracks the pointer without a press)
- keyboard control of every divider (arrows, Shift for big steps, Home / End) and a one-time sway that shows the
  divider can move (off with reduced motion)
- the numbers that changed (`StatsBand`), a call to action (`CtaBand`) and a footer (`SiteFooter`)

## Files

```
march.project.json      name, title, entry, the blocks and features of the project
src/main.tsx            the page (entry): navigation, hero, the comparisons, numbers, call to action, footer
src/screens.tsx         the small old / new screens: feed, profile, reading
src/styles.css          the page frame, the product mock, the comparison grid and the old / new screens
src/data/posts.ts       the feed posts and the reading paragraph shown on both sides
src/data/demo-kit.tsx   MockApp, a product screen drawn with markup (both sides of the big comparison)
src/data/footer.ts      the footer link columns
```

## Adapting it

- **Your screens**: replace the components in `src/screens.tsx` (or put screenshots in a `Picture` from `march/ui`)
  and the two `MockApp`s of the big comparison. Keep `ratio` on each `BeforeAfter` so the box is reserved.
- **Captions and numbers**: in `src/main.tsx`.
- **How the divider moves**: `orientation="vertical"`, `follow`, `hint={false}` on each `BeforeAfter`.

## Changed from the marchjs.com page

- The note under "erişilebilirlik puanı" names no third-party tool: it reads "otomatik denetim" (the site named a
  browser audit tool).

## Running

Open the project in MarchIDE (layout: `project`); the preview renders `src/main.tsx`. Links are in-page anchors or `#`
placeholders, so the page runs as is inside the preview frame.
