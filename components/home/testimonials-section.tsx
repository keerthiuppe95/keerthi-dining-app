"use client"

import { useState, useEffect, useCallback } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

const testimonials = [
  {
    name: "Eleanor Whitfield",
    role: "Food Critic, The Guardian",
    quote: "Aurum redefines what fine dining means in London. Every bite is a revelation, every moment an experience to savour.",
    rating: 5,
  },
  {
    name: "James Crawford",
    role: "Regular Guest",
    quote: "We have celebrated every anniversary here for the past ten years. The consistency and creativity never cease to amaze.",
    rating: 5,
  },
  {
    name: "Sofia Marchetti",
    role: "Sommelier",
    quote: "The wine pairing programme is extraordinary. Chef Marcus has an intuitive understanding of how flavour and wine dance together.",
    rating: 5,
  },
  {
    name: "David Nakamura",
    role: "Travel Writer",
    quote: "Of all the restaurants I have visited across Europe, Aurum remains in my top three. A truly transcendent experience.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000)
    return () => clearInterval(timer)
  }, [nextSlide])

  const testimonial = testimonials[currentIndex]

  return (
    <section className="bg-secondary py-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-primary font-[family-name:var(--font-body)] font-light">
            Testimonials
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
            What Our Guests Say
          </h2>
        </div>

        {/* Testimonial slider */}
        <div className="relative">
          <div className="min-h-[240px] text-center">
            {/* Stars */}
            <div className="mb-6 flex items-center justify-center gap-1">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="mb-8 text-xl italic leading-relaxed text-foreground md:text-2xl">
              {`"${testimonial.quote}"`}
            </blockquote>

            {/* Author */}
            <p className="text-sm font-semibold uppercase tracking-widest text-primary font-[family-name:var(--font-body)]">
              {testimonial.name}
            </p>
            <p className="mt-1 text-xs text-muted-foreground font-[family-name:var(--font-body)]">
              {testimonial.role}
            </p>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prevSlide}
              className="flex h-10 w-10 items-center justify-center border border-border text-muted-foreground transition-colors duration-200 hover:border-primary hover:text-primary"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2 transition-all duration-300 ${
                    i === currentIndex
                      ? "w-8 bg-primary"
                      : "w-2 bg-border hover:bg-muted-foreground"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="flex h-10 w-10 items-center justify-center border border-border text-muted-foreground transition-colors duration-200 hover:border-primary hover:text-primary"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
