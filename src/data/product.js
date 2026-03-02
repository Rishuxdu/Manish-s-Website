const perfumes = [
  {
    id: "white-oud",
    name: "White Oud",
    tagline: "Pure elegance in every drop.",
    description: `White Oud is a smooth, soft and luxurious fragrance with a clean woody aroma. It is a lighter and more refined version of traditional oud, perfect for daily and special occasions.

Fragrance Profile:
Woody, Soft, Slightly Sweet, Musky

Best For:
Men & Women

Occasion:
Daily Wear, Parties, Weddings, Evening Wear

Longevity:
6–12 Hours (Approx.)

Application:
Apply 1–2 drops on pulse points like wrist, neck, and behind ears. Do not rub after applying.`,
    image: "/images/white-oud.jpg",
  },

  {
    id: "white-musk",
    name: "White Musk",
    tagline: "Soft. Clean. Addictive.",
    description: `White Musk is a soft and comforting fragrance with a clean powdery touch. It gives a fresh and elegant aura that feels light yet long-lasting.

Fragrance Profile:
Musky, Powdery, Soft, Clean

Best For:
Men & Women

Occasion:
Daily Wear, Office, Casual Outings

Longevity:
6–10 Hours (Approx.)

Application:
Apply 1–2 drops on pulse points like wrist, neck, and behind ears. Do not rub after applying.`,
    image: "/images/white-musk.jpg",
  },

  {
    id: "musk-rijali",
    name: "Musk Rijali",
    tagline: "Royal depth with timeless warmth.",
    description: `Musk Rijali is a rich and deep traditional musk fragrance with a royal presence. It delivers warmth and intensity for those who prefer bold scents.

Fragrance Profile:
Strong Musky, Warm, Deep, Intense

Best For:
Men

Occasion:
Evening Wear, Special Occasions, Formal Events

Longevity:
8–14 Hours (Approx.)

Application:
Apply 1–2 drops on pulse points like wrist, neck, and behind ears. Do not rub after applying.`,
    image: "/images/musk-rijali.jpg",
  },

  {
    id: "mitti",
    name: "Mitti",
    tagline: "Earthy calm after the first rain.",
    description: `Mitti captures the nostalgic scent of wet earth after rainfall. It is calming, grounding, and beautifully natural.

Fragrance Profile:
Earthy, Natural, Soft, Fresh

Best For:
Men & Women

Occasion:
Daily Wear, Meditation, Relaxed Evenings

Longevity:
5–8 Hours (Approx.)

Application:
Apply 1–2 drops on pulse points like wrist, neck, and behind ears. Do not rub after applying.`,
    image: "/images/mitti.jpg",
  },

  {
    id: "white-jesmine",
    name: "White Jesmine",
    tagline: "Floral purity with graceful charm.",
    description: `White Jesmine is a delicate floral fragrance with a pure and elegant jasmine aroma. It feels soft, graceful, and timeless.

Fragrance Profile:
Floral, Sweet, Fresh, Soft

Best For:
Women

Occasion:
Daily Wear, Festive Occasions, Day Events

Longevity:
6–10 Hours (Approx.)

Application:
Apply 1–2 drops on pulse points like wrist, neck, and behind ears. Do not rub after applying.`,
    image: "/images/white-jesmine.jpg",
  },

  {
    id: "red-rose",
    name: "Red Rose",
    tagline: "Bold romance in every note.",
    description: `Red Rose is a rich and romantic floral fragrance with bold rose dominance. It expresses passion and elegance beautifully.

Fragrance Profile:
Floral, Sweet, Romantic, Fresh

Best For:
Women

Occasion:
Date Nights, Weddings, Special Occasions

Longevity:
6–9 Hours (Approx.)

Application:
Apply 1–2 drops on pulse points like wrist, neck, and behind ears. Do not rub after applying.`,
    image: "/images/red-rose.jpg",
  },

  {
    id: "velvet-musk",
    name: "Velvet Musk",
    tagline: "Smooth luxury that lingers.",
    description: `Velvet Musk blends smooth musk with subtle sweetness, creating a luxurious and long-lasting scent.

Fragrance Profile:
Musky, Smooth, Warm, Slightly Sweet

Best For:
Men & Women

Occasion:
Evening Wear, Parties, Formal Events

Longevity:
8–12 Hours (Approx.)

Application:
Apply 1–2 drops on pulse points like wrist, neck, and behind ears. Do not rub after applying.`,
    image: "/images/velvet-musk.jpg",
  },

  {
    id: "levender-french",
    name: "Levender French",
    tagline: "Calm sophistication with a French touch.",
    description: `Levender French offers calming lavender freshness with a refined European elegance.

Fragrance Profile:
Fresh, Herbal, Floral, Clean

Best For:
Men & Women

Occasion:
Daily Wear, Office, Summer Days

Longevity:
5–9 Hours (Approx.)

Application:
Apply 1–2 drops on pulse points like wrist, neck, and behind ears. Do not rub after applying.`,
    image: "/images/levender-french.jpg",
  },

  {
    id: "sandalwood",
    name: "Sandalwood",
    tagline: "Deep woody richness for true connoisseurs.",
    description: `Sandalwood is a deep, creamy and woody fragrance that reflects traditional richness and calm strength.

Fragrance Profile:
Woody, Creamy, Warm, Earthy

Best For:
Men & Women

Occasion:
Spiritual Events, Evenings, Formal Gatherings

Longevity:
8–14 Hours (Approx.)

Application:
Apply 1–2 drops on pulse points like wrist, neck, and behind ears. Do not rub after applying.`,
    image: "/images/sandalwood.jpg",
  },

  {
    id: "firdaus",
    name: "Firdaus",
    tagline: "Fresh green serenity.",
    description: `Firdaus is a fresh and vibrant fragrance inspired by green landscapes and natural serenity.

Fragrance Profile:
Green, Fresh, Slightly Sweet, Herbal

Best For:
Men & Women

Occasion:
Daily Wear, Summer, Casual Outings

Longevity:
6–10 Hours (Approx.)

Application:
Apply 1–2 drops on pulse points like wrist, neck, and behind ears. Do not rub after applying.`,
    image: "/images/firdaus.jpg",
  },

  {
    id: "red-oud",
    name: "Red Oud",
    tagline: "Dark intensity with fiery character.",
    description: `Red Oud is a bold and intense fragrance with deep woody richness and powerful character.

Fragrance Profile:
Woody, Spicy, Strong, Intense

Best For:
Men

Occasion:
Night Events, Winter, Special Occasions

Longevity:
10–16 Hours (Approx.)

Application:
Apply 1–2 drops on pulse points like wrist, neck, and behind ears. Do not rub after applying.`,
    image: "/images/red-oud.jpg",
  },

  {
    id: "yellow-oud",
    name: "Yellow Oud",
    tagline: "Warm golden aura of luxury.",
    description: `Yellow Oud delivers warmth and golden richness with a softer oud experience.

Fragrance Profile:
Woody, Warm, Slightly Sweet, Rich

Best For:
Men & Women

Occasion:
Evening Wear, Weddings, Festive Occasions

Longevity:
8–14 Hours (Approx.)

Application:
Apply 1–2 drops on pulse points like wrist, neck, and behind ears. Do not rub after applying.`,
    image: "/images/yellow-oud.jpg",
  },

  {
    id: "gucci-flora",
    name: "Gucci Flora",
    tagline: "Playful floral elegance.",
    description: `Gucci Flora is a playful and elegant floral fragrance with modern feminine charm.

Fragrance Profile:
Floral, Sweet, Fresh, Light

Best For:
Women

Occasion:
Day Events, Parties, Casual Wear

Longevity:
6–10 Hours (Approx.)

Application:
Apply 1–2 drops on pulse points like wrist, neck, and behind ears. Do not rub after applying.`,
    image: "/images/gucci-flora.jpg",
  },

  {
    id: "agr-oud",
    name: "Agr Oud",
    tagline: "Rare depth for bold personalities.",
    description: `Agr Oud is a rare and strong oud fragrance designed for confident personalities.

Fragrance Profile:
Woody, Deep, Intense, Smoky

Best For:
Men

Occasion:
Formal Events, Night Wear, Winter

Longevity:
10–16 Hours (Approx.)

Application:
Apply 1–2 drops on pulse points like wrist, neck, and behind ears. Do not rub after applying.`,
    image: "/images/agr-oud.jpg",
  },

  {
    id: "khus",
    name: "Khus",
    tagline: "Cooling freshness with earthy strength.",
    description: `Khus is a cooling vetiver-based fragrance with earthy freshness and natural calmness.

Fragrance Profile:
Earthy, Fresh, Green, Woody

Best For:
Men & Women

Occasion:
Summer, Daily Wear, Relaxed Evenings

Longevity:
6–9 Hours (Approx.)

Application:
Apply 1–2 drops on pulse points like wrist, neck, and behind ears. Do not rub after applying.`,
    image: "/images/khus.jpg",
  },

  {
    id: "kasturi-musk",
    name: "Kasturi Musk",
    tagline: "Traditional musk with royal depth.",
    description: `Kasturi Musk is a traditional rich musk fragrance known for its deep and royal aura.

Fragrance Profile:
Musky, Warm, Deep, Traditional

Best For:
Men

Occasion:
Religious Events, Evenings, Winter

Longevity:
8–14 Hours (Approx.)

Application:
Apply 1–2 drops on pulse points like wrist, neck, and behind ears. Do not rub after applying.`,
    image: "/images/kasturi-musk.jpg",
  },

  {
    id: "parijat",
    name: "Parijat",
    tagline: "Delicate floral grace.",
    description: `Parijat is a soft and delicate floral fragrance inspired by night-blooming flowers.

Fragrance Profile:
Floral, Light, Sweet, Fresh

Best For:
Women

Occasion:
Daily Wear, Festive Occasions

Longevity:
5–8 Hours (Approx.)

Application:
Apply 1–2 drops on pulse points like wrist, neck, and behind ears. Do not rub after applying.`,
    image: "/images/parijat.jpg",
  },

  {
    id: "motiya",
    name: "Motiya",
    tagline: "Classic jasmine elegance.",
    description: `Motiya offers classic jasmine elegance with a rich and traditional floral character.

Fragrance Profile:
Floral, Sweet, Strong, Elegant

Best For:
Women

Occasion:
Weddings, Evening Wear, Celebrations

Longevity:
6–10 Hours (Approx.)

Application:
Apply 1–2 drops on pulse points like wrist, neck, and behind ears. Do not rub after applying.`,
    image: "/images/motiya.jpg",
  },

  {
    id: "purple-oud",
    name: "Purple Oud",
    tagline: "Mysterious and unforgettable.",
    description: `Purple Oud is a mysterious and bold fragrance combining dark woody richness with smooth warmth.

Fragrance Profile:
Woody, Deep, Warm, Slightly Sweet

Best For:
Men & Women

Occasion:
Night Wear, Special Occasions

Longevity:
8–14 Hours (Approx.)

Application:
Apply 1–2 drops on pulse points like wrist, neck, and behind ears. Do not rub after applying.`,
    image: "/images/purple-oud.jpg",
  },

  {
    id: "sandalimitti",
    name: "Sandalimitti",
    tagline: "Earth meets wood in perfect harmony.",
    description: `Sandalimitti beautifully blends sandalwood and earthy mitti notes, creating a natural and grounding fragrance.

Fragrance Profile:
Woody, Earthy, Warm, Natural

Best For:
Men & Women

Occasion:
Daily Wear, Calm Evenings

Longevity:
6–10 Hours (Approx.)

Application:
Apply 1–2 drops on pulse points like wrist, neck, and behind ears. Do not rub after applying.`,
    image: "/images/sandalimitti.jpg",
  },
]

export default perfumes