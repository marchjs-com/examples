// TodayEmoji: a creative, simple EmojiPicker. Today's emoji: only faces, a quiet panel, and the chosen one shown huge.
//
// What it shows and why: the picker is easy to shrink to a single purpose. `categories` limits it to the faces, and the
// switches for recents, skin tones, preview and storage are turned off, so what is left is a plain grid and a search
// box. The picked emoji is just a string, so we can show it as large as we like.
import { EmojiPicker } from "march/entry"

export function TodayEmoji() {
  // The emoji of the day, starting with a gentle smile.
  let $today = "🙂"
  return <div sx={{ flex: ["row", "center", "wrap"], gap: 4 }}>
    {/* The big emoji, with an accessible name for screen readers. */}
    <span sx={{ text: "2xl" }} aria-label="Bugünün emojisi">{$today}</span>
    {/* The picker, prop by prop:
        - categories={["smileys"]}: only the faces category.
        - columns={6}: six emoji per row.
        - recent={0}: keep no "recently used" list.
        - skinTones={false}: hide the skin tone button (faces have no tones).
        - preview={false}: no big preview of the emoji under the pointer (we show the chosen one instead).
        - storageKey={false}: remember nothing in the browser.
        - placeholder: the search box hint.
        - onPick: store the chosen emoji. */}
    <EmojiPicker categories={["smileys"]} columns={6} recent={0} skinTones={false} preview={false} storageKey={false}
      placeholder="Bugün nasılsın?" onPick={(e: string) => $today = e} />
  </div>
}
