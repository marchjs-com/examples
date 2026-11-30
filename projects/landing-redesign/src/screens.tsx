// The small "before" and "after" screens of the details section: feed, profile and reading, old and new.
//
// Each is plain markup styled in styles.css (.sc-rd-…): the old versions are dense and grey, the new ones use cards,
// an avatar, big numbers and larger type. They are pictures of a screen, not working screens, so every one is
// aria-hidden: the BeforeAfter around it has an accessible label and the figcaption explains the change.
// To compare your own screens, replace these components (a screenshot in a Picture from "march/ui" works too) and keep
// the names main.tsx imports, or change the imports.
import { POSTS, TEXT } from "./data/posts.ts";

/** The old feed: one dense grey list (name, text, time on one line). */
export function FeedOld() {
  return <div class="sc-rd-feed is-old" aria-hidden="true">
    {POSTS.map((p) => <div class="sc-rd-row"><b>{p.who}</b><span>{p.what}</span><small>{p.when}</small></div>)}
  </div>
}
/** The new feed: cards with an avatar (the first letter, coloured c1–c3), the time as a chip. */
export function FeedNew() {
  return <div class="sc-rd-feed is-new" aria-hidden="true">
    {POSTS.map((p, i) => <div class="sc-rd-card"><i class={`sc-rd-av c${i + 1}`}>{p.who[0]}</i><div><b>{p.who}</b><span>{p.what}</span></div><small>{p.when}</small></div>)}
  </div>
}
/** The old profile: every fact squeezed into one small line. */
export function ProfileOld() {
  return <div class="sc-rd-profile is-old" aria-hidden="true"><i class="sc-rd-av" /><b>Deniz Kaya</b><span>İstanbul · 128 etkinlik · 1,2 B takipçi · Üye: 2023</span></div>
}
/** The new profile: a cover, a bigger avatar and the facts as three numbers. */
export function ProfileNew() {
  return <div class="sc-rd-profile is-new" aria-hidden="true">
    <i class="sc-rd-cover" /><i class="sc-rd-av c2">D</i><b>Deniz Kaya</b><span>İstanbul</span>
    <div class="sc-rd-nums"><p><b>128</b>etkinlik</p><p><b>1,2 B</b>takipçi</p><p><b>2023</b>üye</p></div>
  </div>
}
/** Reading, old: small, tight, justified text (the paragraph twice, to fill the box like the old layout did). */
export const ReadOld = () => <div class="sc-rd-read is-old" aria-hidden="true"><p>{TEXT}</p><p>{TEXT}</p></div>
/** Reading, new: one paragraph in larger type with more line spacing. */
export const ReadNew = () => <div class="sc-rd-read is-new" aria-hidden="true"><p>{TEXT}</p></div>
