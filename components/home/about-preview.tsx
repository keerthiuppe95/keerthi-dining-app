import Image from "next/image"
import Link from "next/link"

export function AboutPreview() {
  return (
    <section className="bg-secondary py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/chef-1.png"
              alt="Aurum restaurant interior with candlelit tables"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col gap-6">
            <p className="text-sm uppercase tracking-[0.3em] text-primary font-[family-name:var(--font-body)] font-light">
              Our Story
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
              A Tradition of Excellence Since 1998
            </h2>
            <p className="leading-relaxed text-muted-foreground font-[family-name:var(--font-body)] font-light">
              Nestled in the heart of Mayfair, Aurum has been a beacon of fine dining for over two decades. Our philosophy is simple: source the finest seasonal ingredients, prepare them with respect and creativity, and present them in an atmosphere of timeless elegance.
            </p>
            <p className="leading-relaxed text-muted-foreground font-[family-name:var(--font-body)] font-light">
              Every detail, from our hand-selected wine collection to the warm glow of our candlelit dining room, has been carefully curated to create unforgettable moments.
            </p>
            <Link
              href="/about"
              className="mt-2 w-fit border border-primary bg-transparent px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground font-[family-name:var(--font-body)]"
            >
              Discover More
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
