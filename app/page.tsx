import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { FeaturedDishes } from "@/components/home/featured-dishes"
import { AboutPreview } from "@/components/home/about-preview"
import { ChefSection } from "@/components/home/chef-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { ReservationCta } from "@/components/home/reservation-cta"

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedDishes />
        <AboutPreview />
        <ChefSection />
        <TestimonialsSection />
        <ReservationCta />
      </main>
      <Footer />
    </>
  )
}
