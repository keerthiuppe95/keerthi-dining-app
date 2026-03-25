import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { MenuGrid } from "@/components/menu/menu-grid"

export const metadata = {
  title: "Menu | Aurum Fine Dining",
  description: "Explore our seasonal menu featuring exquisite starters, mains, desserts, and hand-crafted cocktails.",
}

export default function MenuPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        {/* Page header */}
        <section className="bg-background py-16">
          <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-primary font-[family-name:var(--font-body)] font-light">
              Our Selection
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-6xl text-balance">
              The Menu
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground font-[family-name:var(--font-body)] font-light">
              Each dish is crafted from the finest seasonal ingredients, celebrating tradition and innovation in every bite.
            </p>
          </div>
        </section>

        {/* Menu grid */}
        <section className="bg-background pb-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <MenuGrid />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
