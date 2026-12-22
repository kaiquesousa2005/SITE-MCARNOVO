import Header from "@/components/Header"
import Footer from "@/components/Footer"
import Hero from "@/components/home/hero"
import FeaturedVehicles from "@/components/home/featured-vehicles"
import StoreShowcase from "@/components/home/store-showcase"
import Financing from "@/components/home/financing"
import SoldStory from "@/components/home/sold-story"
import ContactSection from "@/components/home/contact-section"

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeaturedVehicles />
        <StoreShowcase />
        <Financing />
        <SoldStory />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
