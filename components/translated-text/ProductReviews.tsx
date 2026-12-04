// ProductReviews: a real-life TranslatedText. Customer reviews in several languages on a product page, translated
// on demand by the shop's own translation service.
//
// What it shows and why: reviews arrive in whatever language the customer writes; the reader wants them in theirs.
// The `translate` hook is where your app calls its own service: March sends nothing anywhere by itself. While the hook
// works, a skeleton keeps the review's place; if it fails, the original stays and a "Yeniden dene" button appears.
// Here the hook is a fake (a small dictionary and a timer), so the example needs no network: the German review is
// missing from the dictionary on purpose, to show the failure and the retry.
import { Card, Badge } from "march/ui"
import { TranslatedText } from "march/text"

// The fake service's "knowledge": original text -> Turkish.
const DICTIONARY: Record<string, string> = {
  "Great blender, makes smoothies in seconds. A bit loud though.": "Harika bir blender, saniyeler içinde smoothie yapıyor. Biraz gürültülü ama.",
  "Muy buena calidad y llegó en dos días.": "Kalitesi çok iyi, iki günde geldi.",
}

// The translation hook: (original, from, to, { signal }) => Promise<string>. A real one would call your server and pass
// `signal` along, so an old request is cancelled when the text or the target language changes.
const translate = (original: string, from: string | undefined, to: string, { signal }: { signal: AbortSignal }) =>
  new Promise<string>((resolve, reject) => {
    const timer = setTimeout(() => (DICTIONARY[original] ? resolve(DICTIONARY[original]) : reject(new Error("unknown"))), 900)
    signal.addEventListener("abort", () => clearTimeout(timer))
  })

// The reviews as they come from the shop's database.
const REVIEWS = [
  { name: "Emily R.", stars: 4, lang: "en", body: "Great blender, makes smoothies in seconds. A bit loud though." },
  { name: "Carlos M.", stars: 5, lang: "es", body: "Muy buena calidad y llegó en dos días." },
  { name: "Jonas K.", stars: 3, lang: "de", body: "Funktioniert gut, aber der Deckel klemmt manchmal." },
]

export function ProductReviews() {
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    <h3>Müşteri yorumları</h3>
    {REVIEWS.map((r) => <Card title={r.name} actions={<Badge tone="warn">{"★".repeat(r.stars)}</Badge>}>
      {/* - translate: the hook above; it runs again for a new text, a new target language or a retry.
          - from: the review's language; to: the reader's language (left out, the app's locale is used).
          - source: a note after the line, so readers know a machine made it.
          - as="blockquote": the text element; a review is a quotation. */}
      <TranslatedText original={r.body} from={r.lang} to="tr" translate={translate} source="Makine çevirisi" as="blockquote" />
    </Card>)}
  </div>
}
