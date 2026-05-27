import { createClient } from "@sanity/client"

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production"

export const sanityClient = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion: "2024-01-01",
      useCdn: true,
    })
  : null

export type Beer = {
  _id: string
  name: string
  style: string
  description?: string
  abv?: number
  price?: number
  available: boolean
  order?: number
}

export type FoodItem = {
  _id: string
  name: string
  category: "snack" | "starter" | "main" | "dessert"
  description?: string
  price: number
  allergens?: string[]
  available: boolean
}

const MOCK_BEERS: Beer[] = [
  { _id: "1", name: "Törst IPA", style: "IPA", description: "Fruktig och besk med inslag av citrus och tallkvistar.", abv: 6.5, price: 89, available: true, order: 1 },
  { _id: "2", name: "Borgmästarlager", style: "Lager", description: "Krispig och läskande med lätt humlebeska.", abv: 4.8, price: 72, available: true, order: 2 },
  { _id: "3", name: "Smålänning Pale Ale", style: "Pale Ale", description: "Balanserad med inslag av karamell och citrusblomma.", abv: 5.2, price: 79, available: true, order: 3 },
  { _id: "4", name: "Vetehorisont", style: "Vetröl", description: "Mjuk och krämig med toner av banan och kryddnejlika.", abv: 4.9, price: 75, available: true, order: 4 },
  { _id: "5", name: "Nattsvart Stout", style: "Imperial Stout", description: "Komplex och robust med kaffe, choklad och rostat malt.", abv: 9.2, price: 115, available: true, order: 5 },
  { _id: "6", name: "Sessionsfrihet", style: "Session Ale", description: "Lättdrucken med friska humlenoter. Perfekt för längre kvällar.", abv: 3.8, price: 65, available: true, order: 6 },
]

const MOCK_FOODS: FoodItem[] = [
  // ── Snacks & Smårätter ──────────────────────────────────────────
  { _id: "f1",  name: "Nötblandning",      category: "snack", price: 30,  available: true },
  { _id: "f2",  name: "Chips",             category: "snack", price: 30,  available: true },
  { _id: "f3",  name: "Ölkorv",            category: "snack", price: 40,  available: true },
  { _id: "f4",  name: "Oliver",            category: "snack", price: 40,  available: true },
  { _id: "f5",  name: "Cornichoner",       category: "snack", price: 30,  available: true },
  { _id: "f6",  name: "Potatisklytor",     category: "snack", description: "Med örtmajö & gräslök.", price: 60,  allergens: ["VEG"], available: true },
  { _id: "f7",  name: "Syrlig Tomatsallad",category: "snack", description: "Tomatmix, rödlök, gräslök, balsamico, citron.", price: 50,  allergens: ["VEG"], available: true },
  { _id: "f8",  name: "Calamari",          category: "snack", description: "Friterad bläckfisk, aioli, citron & gräslök.", price: 85,  available: true },
  { _id: "f9",  name: "Charkbricka",       category: "snack", description: "Coppa, chorizo, ädelost, Gruyere, cornichons, knäcke m. havssalt & fikonmarmelad.", price: 130, allergens: ["GF"], available: true },

  // ── Street – Mellanrätter ───────────────────────────────────────
  { _id: "f10", name: "Taco Fish",              category: "starter", description: "Friterad torsk, sojamajonnäs, salladslökdressing, koriander.", price: 95,  available: true },
  { _id: "f11", name: "Taco Halloumi",          category: "starter", description: "Friterad halloumi, sojamajonnäs, salladslökdressing, koriander.", price: 85,  allergens: ["VEG"], available: true },
  { _id: "f12", name: "Bao Buns Pork 2 st",     category: "starter", description: "Fläsksida, hoisin sås, picklad gurka, kimchi, sojamajo, koriander, jordnötter.", price: 120, available: true },
  { _id: "f13", name: "Bao Buns Halloumi 2 st", category: "starter", description: "Friterad halloumi, hoisin sås, picklad gurka, kimchi, sojamajo, koriander, jordnötter.", price: 110, allergens: ["VEG"], available: true },

  // ── Törst Foccacias ─────────────────────────────────────────────
  { _id: "f14", name: "Reuben",     category: "main", description: "Pastrami av nötinnanlår, Gruyere, Rhode Island dressing, surkål, pickles.", price: 160, available: true },
  { _id: "f15", name: "Entrecote",  category: "main", description: "Entrecote, BBQ-sås, karamelliserad lök, dijon- och pepparrotskräm, picklad lök, salladsmix.", price: 185, available: true },
  { _id: "f16", name: "Chorizo",    category: "main", description: "Chorizo, Törst's tomatsås, mozzarella, parmesan, pesto, gräslök & tomatsallad.", price: 150, available: true },
  { _id: "f17", name: "Mortadella", category: "main", description: "Mortadella, burrata, pesto, pistagenötter, salladsmix & balsamico.", price: 150, available: true },
  { _id: "f18", name: "Burrata",    category: "main", description: "Burrata, pesto, pistagenötter, salladsmix & balsamico.", price: 140, allergens: ["VEG"], available: true },
  { _id: "f19", name: "Veggie",     category: "main", description: "Törst's tomatsås, mozzarella, parmesan, tomatsallad, pesto & gräslök.", price: 140, allergens: ["VEG"], available: true },

  // ── Sött & Gött ─────────────────────────────────────────────────
  { _id: "f20", name: "Glass & Chokladsås", category: "dessert", price: 55,  available: true },
  { _id: "f21", name: "Citronsorbet",       category: "dessert", price: 55,  available: true },
  { _id: "f22", name: "Colonel",            category: "dessert", description: "Citronsorbet & vodka.", price: 95,  available: true },
]

export async function getBeers(): Promise<Beer[]> {
  if (!sanityClient) return MOCK_BEERS
  try {
    const beers = await sanityClient.fetch<Beer[]>(
      `*[_type == "beer" && available == true] | order(order asc)`,
      {},
      { next: { revalidate: 60 } }
    )
    return beers.length > 0 ? beers : MOCK_BEERS
  } catch {
    return MOCK_BEERS
  }
}

export async function getFoodItems(): Promise<FoodItem[]> {
  if (!sanityClient) return MOCK_FOODS
  try {
    const foods = await sanityClient.fetch<FoodItem[]>(
      `*[_type == "foodItem" && available == true] | order(category asc, name asc)`,
      {},
      { next: { revalidate: 60 } }
    )
    return foods.length > 0 ? foods : MOCK_FOODS
  } catch {
    return MOCK_FOODS
  }
}
