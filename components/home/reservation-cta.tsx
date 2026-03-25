import Link from "next/link"
import Image from "next/image"

export function ReservationCta() {
  return (
    <section className="relative py-32">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/reserve-bg.jpg"
          alt="Elegant table setting with candles"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-background/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center lg:px-8">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-primary font-[family-name:var(--font-body)] font-light">
          Private Dining
        </p>
        <h2 className="mb-6 text-3xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
          Reserve Your Experience
        </h2>
        <p className="mb-10 text-base leading-relaxed text-muted-foreground font-[family-name:var(--font-body)] font-light md:text-lg">
          Whether it is an intimate dinner for two or a celebration with loved ones, we craft every occasion into something extraordinary.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="border border-primary bg-primary px-10 py-4 text-xs font-semibold uppercase tracking-widest text-primary-foreground transition-all duration-300 hover:bg-transparent hover:text-primary font-[family-name:var(--font-body)]"
          >
            Book a Table
          </Link>
          <Link
            href="tel:+442079460958"
            className="border border-foreground/30 px-10 py-4 text-xs font-semibold uppercase tracking-widest text-foreground transition-all duration-300 hover:border-primary hover:text-primary font-[family-name:var(--font-body)]"
          >
            Call Us
          </Link>
        </div>
      </div>
    </section>
  )
}
