import Image from "next/image"

export function ChefSection() {
  return (
    <section className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <div className="flex flex-col gap-6 lg:order-1">
            <p className="text-sm uppercase tracking-[0.3em] text-primary font-[family-name:var(--font-body)] font-light">
              Meet the Chef
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
              Chef Marcus Laurent
            </h2>
            <p className="leading-relaxed text-muted-foreground font-[family-name:var(--font-body)] font-light">
              With three Michelin stars and over 25 years of culinary mastery, Chef Marcus Laurent brings a unique fusion of classic French technique and modern innovation. His creations transform the finest seasonal ingredients into works of art.
            </p>
            <blockquote className="border-l-2 border-primary pl-6 italic text-foreground/80">
              {'"Cooking is about emotion, memory, and the courage to surprise. Every plate should tell a story worth remembering."'}
            </blockquote>
          </div>

          {/* Image */}
          <div className="relative aspect-[3/4] overflow-hidden lg:order-2">
            <Image
              src="/images/chef-2.jpg"
              alt="Chef Marcus Laurent in the kitchen"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
