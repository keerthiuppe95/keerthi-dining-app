import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Image from "next/image"

export const metadata = {
  title: "About | Aurum Fine Dining",
  description: "Discover the story behind Aurum, our philosophy, and the passionate team that brings culinary excellence to every plate.",
}

const values = [
  {
    title: "Seasonal Excellence",
    description: "We source only the finest seasonal ingredients from trusted local farms and artisan producers.",
  },
  {
    title: "Culinary Artistry",
    description: "Every dish is a canvas. Our chefs blend classical techniques with modern innovation.",
  },
  {
    title: "Warm Hospitality",
    description: "From the moment you arrive, our team ensures every detail contributes to an unforgettable experience.",
  },
]

const milestones = [
  { year: "1998", event: "Aurum opens its doors in Mayfair" },
  { year: "2003", event: "Awarded first Michelin star" },
  { year: "2008", event: "Chef Marcus Laurent joins as Executive Chef" },
  { year: "2012", event: "Second Michelin star received" },
  { year: "2018", event: "Complete renovation and wine cellar expansion" },
  { year: "2022", event: "Third Michelin star awarded" },
]

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        {/* Hero */}
        <section className="bg-background py-16">
          <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-primary font-[family-name:var(--font-body)] font-light">
              Our Story
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-6xl text-balance">
              A Legacy of Flavour
            </h1>
          </div>
        </section>

        {/* Story section */}
        <section className="bg-background pb-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="/images/about-story.jpg"
                  alt="The original Aurum dining room"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-6">
                <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
                  Born From Passion, Built on Tradition
                </h2>
                <p className="leading-relaxed text-muted-foreground font-[family-name:var(--font-body)] font-light">
                  Aurum was founded in 1998 by restaurateur Henri Beaumont, who envisioned a dining destination where the warmth of classic hospitality meets the creativity of modern cuisine. What began as a small 30-seat restaurant quickly became one of London&apos;s most celebrated dining experiences.
                </p>
                <p className="leading-relaxed text-muted-foreground font-[family-name:var(--font-body)] font-light">
                  Today, under the culinary direction of Chef Marcus Laurent, Aurum continues to push boundaries while honouring the traditions that made it legendary. Our three Michelin stars reflect our unwavering commitment to excellence in every detail.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-secondary py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-16 text-center">
              <p className="mb-3 text-sm uppercase tracking-[0.3em] text-primary font-[family-name:var(--font-body)] font-light">
                Our Philosophy
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
                What Guides Us
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="flex flex-col gap-4 border border-border bg-card p-8"
                >
                  <h3 className="text-xl font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="leading-relaxed text-muted-foreground font-[family-name:var(--font-body)] font-light">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="bg-background py-24">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <div className="mb-16 text-center">
              <p className="mb-3 text-sm uppercase tracking-[0.3em] text-primary font-[family-name:var(--font-body)] font-light">
                Our Journey
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
                Milestones
              </h2>
            </div>

            <div className="flex flex-col gap-0">
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  className={`flex items-start gap-6 py-6 ${
                    i < milestones.length - 1 ? "border-b border-border" : ""
                  }`}
                >
                  <span className="shrink-0 text-2xl font-bold text-primary md:text-3xl">
                    {m.year}
                  </span>
                  <p className="pt-1 leading-relaxed text-muted-foreground font-[family-name:var(--font-body)] font-light md:text-lg">
                    {m.event}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team section */}
        <section className="bg-secondary py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-16 text-center">
              <p className="mb-3 text-sm uppercase tracking-[0.3em] text-primary font-[family-name:var(--font-body)] font-light">
                The Team
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
                The People Behind Aurum
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  name: "Chef Marcus Laurent",
                  role: "Executive Chef",
                  image: "/images/chef.jpg",
                },
                {
                  name: "Sophie Duval",
                  role: "Head Sommelier",
                  image: "/images/team-2.jpg",
                },
                {
                  name: "Henri Beaumont",
                  role: "Founder & Director",
                  image: "/images/team-3.jpg",
                },
              ].map((member) => (
                <div key={member.name} className="text-center">
                  <div className="relative mx-auto mb-6 aspect-[3/4] max-w-xs overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground font-[family-name:var(--font-body)]">
                    {member.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
