"use client"

import { useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"

const galleryImages = [
  { src: "/images/gallery/gallery-1.jpg", alt: "Beautifully plated seared scallops with micro greens" },
  { src: "/images/gallery/gallery-2.jpg", alt: "Candlelit dining room at Aurum" },
  { src: "/images/gallery/gallery-3.jpg", alt: "Wagyu beef preparation in the kitchen" },
  { src: "/images/gallery/gallery-4.jpg", alt: "Artisan bread selection with butter" },
  { src: "/images/gallery/gallery-5.jpg", alt: "Wine cellar at Aurum" },
  { src: "/images/gallery/gallery-6.jpg", alt: "Chocolate fondant with gold leaf" },
  { src: "/images/gallery/gallery-7.jpg", alt: "Private dining room setup" },
  { src: "/images/gallery/gallery-8.jpg", alt: "Fresh seasonal ingredients from the market" },
  { src: "/images/gallery/gallery-9.jpg", alt: "Cocktail preparation at the bar" },
  { src: "/images/gallery/gallery-10.jpg", alt: "Elegant table setting for a special event" },
  { src: "/images/gallery/gallery-11.jpg", alt: "Chef plating a dessert course" },
  { src: "/images/gallery/gallery-12.jpg", alt: "Exterior of Aurum restaurant at night" },
]

export function GalleryGrid() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  return (
    <>
      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {galleryImages.map((img, index) => (
          <button
            key={img.src}
            onClick={() => setSelectedImage(index)}
            className="group relative aspect-square overflow-hidden"
            aria-label={`View ${img.alt}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-background/0 transition-colors duration-300 group-hover:bg-background/30" />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center text-foreground transition-colors hover:text-primary"
            aria-label="Close lightbox"
          >
            <X className="h-6 w-6" />
          </button>
          <div
            className="relative mx-6 aspect-[4/3] w-full max-w-4xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].alt}
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  )
}
