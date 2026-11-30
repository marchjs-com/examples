# landing-product: product landing page

A complete product landing page for a made-up social app ("HADİ"), built only from March's website blocks
(`march/landing`). It is the same page as marchjs.com › Örnek uygulamalar › Ürün tanıtım sayfası, as a standalone
multi-file project.

What it shows, top to bottom:

- a reading progress bar and a floating navigation bar with in-page links (`ScrollProgress`, `SiteNav`)
- a product hero whose product frame starts tilted and flattens as you scroll (`Hero variant="product"`)
- an endless strip of community logos (`LogoCloud variant="marquee"`)
- a bento grid of six features, one with a drawn product screen and one with a counter (`FeatureGrid`, `Counter`)
- "how it works" as a scroll story with a pinned, changing picture (`ScrollStory`)
- numbers that count up when they scroll into view (`StatsBand`)
- prices with a monthly / yearly switch (`Pricing`)
- lazily loaded lower half: a testimonial wall, a split FAQ, a gradient call to action and a full footer with a
  newsletter field (`Testimonials`, `Faq`, `CtaBand`, `SiteFooter`)

## Files

```
march.project.json      name, title, entry, the blocks and features of the project
src/main.tsx            the page (entry): navigation, hero, logos, features, story, numbers, prices
src/more.tsx            the lower half, loaded with lazy() when it comes near: testimonials, FAQ, call to action, footer
src/styles.css          styles of the non-March pieces (page frame, product mock, bento stat, wordmarks, story media)
src/data/demo-kit.tsx   MockApp (a product screen drawn with markup) and Wordmark logos
src/data/features.ts    the six features
src/data/story.tsx      the four "how it works" steps (their media are JSX)
src/data/stats.ts       the four numbers
src/data/pricing.ts     the two plans
src/data/testimonials.ts  the quotes
src/data/faq.ts         the questions
src/data/footer.ts      the footer link columns
```

## Adapting it

- **Texts and content**: edit the files in `src/data/`. Headings, leads and button labels of each section are in
  `src/main.tsx` and `src/more.tsx`.
- **Sections**: each section is one `SiteSection` with an `id`; the navigation links (`LINKS` in `main.tsx`) point at
  those ids. Remove a section together with its link, or add both.
- **Pictures**: `MockApp` and `Wordmark` stand in for screenshots and logos so the project needs no image files.
  Replace them with `Picture` from `march/ui` when you have real artwork.
- **Look**: the blocks follow the theme (light / dark, any March theme). `src/styles.css` only styles the pieces that
  are not blocks.
- **One file instead of two**: import `./more.tsx` normally in `main.tsx` and drop `lazy()`.
- **Newsletter**: `onSubmit` in `more.tsx` waits 0.7 s instead of calling a server; put your request there.

## Running

Open the project in MarchIDE (layout: `project`); the preview renders `src/main.tsx`. All links are in-page anchors or
`#` placeholders, so the page runs as is inside the preview frame.
