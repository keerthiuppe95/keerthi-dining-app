import Link from "next/link"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg1.jpg"
          alt="Elegant restaurant interior with warm lighting"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-background/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-primary font-[family-name:var(--font-body)] font-light">
          Fine Dining Experience
        </p>
        <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-foreground md:text-7xl lg:text-8xl text-balance">
          Where Culinary Art Meets Elegance
        </h1>
        <p className="mx-auto mb-10 max-w-xl text-base leading-relaxed text-muted-foreground font-[family-name:var(--font-body)] font-light md:text-lg">
          Experience the finest seasonal ingredients, expertly crafted into dishes that captivate every sense. A journey of flavor awaits.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/menu"
            className="border border-primary bg-primary px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-primary-foreground transition-all duration-300 hover:bg-transparent hover:text-primary font-[family-name:var(--font-body)]"
          >
            Explore Menu
          </Link>
          <Link
            href="/contact"
            className="border border-foreground/30 px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-foreground transition-all duration-300 hover:border-primary hover:text-primary font-[family-name:var(--font-body)]"
          >
            Reserve a Table
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="h-12 w-px animate-pulse bg-primary/50" />
      </div>
    </section>
  )
}
