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
  { _id: "f1", name: "Pubi-bräda", category: "snack", description: "Urval av lagrade ostar, kallskuret, pickles och hembakat bröd.", price: 195, allergens: ["Mjölk", "Gluten"], available: true },
  { _id: "f2", name: "Nachos Törst", category: "snack", description: "Varma nachos med guacamole, jalapeño, gräddfil och cheddar.", price: 129, allergens: ["Mjölk"], available: true },
  { _id: "f3", name: "Popcornräkor", category: "snack", description: "Krispigt friterade räkor med sriracha-aioli.", price: 119, allergens: ["Skaldjur", "Ägg", "Gluten"], available: true },
  { _id: "f4", name: "Löksoppa med osttoast", category: "starter", description: "Klassisk fransk löksoppa med gruyèreostgratinerat bröd.", price: 115, allergens: ["Gluten", "Mjölk"], available: true },
  { _id: "f5", name: "Törst Burgare", category: "main", description: "200g nötfärs, karamelliserad lök, pickles, cheddar och husets sås. Serveras med fries.", price: 185, allergens: ["Gluten", "Mjölk", "Ägg"], available: true },
  { _id: "f6", name: "Fish & Chips", category: "main", description: "Ölpanerad torsk med fries, remouladsås och citron.", price: 175, allergens: ["Fisk", "Gluten", "Ägg"], available: true },
  { _id: "f7", name: "Grillad laxfilé", category: "main", description: "Laxfilé med smörsås, säsongens grönsaker och citrondressing.", price: 195, allergens: ["Fisk", "Mjölk"], available: true },
  { _id: "f8", name: "Chokladkaka", category: "dessert", description: "Varm chokladkaka med vaniljglass och karamellsås.", price: 95, allergens: ["Gluten", "Mjölk", "Ägg"], available: true },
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
