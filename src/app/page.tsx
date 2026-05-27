import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import About from "@/components/About"
import Gallery from "@/components/Gallery"
import BeerSection from "@/components/BeerSection"
import FoodSection from "@/components/FoodSection"
import OpeningHours from "@/components/OpeningHours"
import MapSection from "@/components/MapSection"
import Booking from "@/components/Booking"
import Footer from "@/components/Footer"
import { getBeers, getFoodItems } from "@/sanity/client"
import { getFirstImage, getAllImages } from "@/lib/images"

export default async function Home() {
  const [beers, foods] = await Promise.all([getBeers(), getFoodItems()])

  const heroBg = getFirstImage("hero")
  const aboutImage = getFirstImage("about")
  const galleryImages = getAllImages("gallery")
  const menuImage = getFirstImage("menu")

  return (
    <main>
      <Navbar />
      <Hero bgImage={heroBg} />
      <OpeningHours />
      <BeerSection beers={beers} menuImage={menuImage} />
      <Gallery images={galleryImages} />
      <About image={aboutImage} />
      <FoodSection foods={foods} />
      <MapSection />
      <Booking />
      <Footer />
    </main>
  )
}
