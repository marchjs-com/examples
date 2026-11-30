// The plans of the pricing section (Pricing).
//
// A PricingPlan has a name, a description, a price and a feature list:
// - price: 0 shows as free; a number is one price; { monthly, yearly } adds the monthly / yearly switch above the
//   cards (yearly is the per-month price of the yearly plan, hence 7999 / 12); null means "ask us".
// - features: strings are included features; { label, included: false } is shown crossed out (honest about what the
//   free plan lacks).
// - featured + badge lift one card and put a label on it. cta is the card's button (add href or onClick to it).
// The currency (TRY) and the "4 ay bedava" saving badge are props in main.tsx, not part of the plans.
import type { PricingPlan } from "march/landing";

export const PLANS: PricingPlan[] = [
  { name: "HADİ", description: "Herkes için, ücretsiz.", price: 0, features: ["Etkinlik keşfet ve katıl", "Sohbet ve görüntülü görüşme", "Akış ve hikâyeler", { label: "Reklamsız", included: false }], cta: { label: "Ücretsiz katıl" } },
  { name: "HADİ Premium", description: "Daha fazlasını isteyenler için. Yıllık ödemede 7.999 TL.", price: { monthly: 999, yearly: 7999 / 12 }, featured: true, badge: "Premium", features: ["Reklamsız", "Öne çıkan profil", "Gelişmiş filtreler", "Etkinliklerde öncelik"], cta: { label: "Premium'a geç" } },
]
