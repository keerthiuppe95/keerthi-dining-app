import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { GalleryGrid } from "@/components/gallery/gallery-grid"

export const metadata = {
  title: "Gallery | Aurum Fine Dining",
  description: "A visual journey through Aurum — from our exquisite dishes to our elegant interiors.",
}

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        {/* Header */}
        <section className="bg-background py-16">
          <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-primary font-[family-name:var(--font-body)] font-light">
              Visual Stories
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-6xl text-balance">
              The Gallery
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground font-[family-name:var(--font-body)] font-light">
              A glimpse into the artistry, atmosphere, and unforgettable moments at Aurum.
            </p>
          </div>
        </section>

        {/* Gallery */}
        <section className="bg-background pb-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <GalleryGrid />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
