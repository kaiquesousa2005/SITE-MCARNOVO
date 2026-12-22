import type { Metadata } from "next"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import AboutHero from "@/components/about/about-hero"
import AboutStory from "@/components/about/about-story"
import AboutTestimonials from "@/components/about/about-testimonials"
import ContactSection from "@/components/home/contact-section"

export const metadata: Metadata = {
  title: "Sobre a loja",
  description:
    "Conheça a MCAR Veículos: mais de 20 anos vendendo seminovos revisados em Fortaleza, com documentação em dia e financiamento facilitado.",
}

export default function SobrePage() {
  return (
    <>
      <Header />
      <main>
        <AboutHero />
        <AboutStory />
        <AboutTestimonials />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
