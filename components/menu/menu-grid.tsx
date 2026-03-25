"use client"

import { useState } from "react"
import Image from "next/image"
import { menuItems, menuCategories, type MenuCategory } from "@/lib/menu-data"
import { cn } from "@/lib/utils"
import { ShoppingBag } from "lucide-react"

export function MenuGrid() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("Starters")

  const filteredItems = menuItems.filter(
    (item) => item.category === activeCategory
  )

  return (
    <div>
      {/* Category tabs */}
      <div className="mb-12 flex flex-wrap items-center justify-center gap-2">
        {menuCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "px-6 py-3 text-xs uppercase tracking-widest transition-all duration-300 font-[family-name:var(--font-body)] font-semibold",
              activeCategory === cat
                ? "border border-primary bg-primary text-primary-foreground"
                : "border border-border text-muted-foreground hover:border-primary hover:text-primary"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu items grid */}
      <div  className={cn( "grid gap-8", filteredItems.length === 1 ? "grid-cols-1 justify-items-center" : "sm:grid-cols-2 lg:grid-cols-4"
  )} >
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group flex flex-col overflow-hidden border border-border bg-card transition-all duration-300 hover:border-primary/50"
          >
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <h3 className="text-lg font-semibold text-foreground">
                {item.name}
              </h3>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground font-[family-name:var(--font-body)]">
                {item.description}
              </p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-lg font-bold text-primary font-[family-name:var(--font-body)]">
                  {item.price}
                </span>
                <button
                  className="flex items-center gap-2 border border-border px-4 py-2 text-xs uppercase tracking-wider text-muted-foreground transition-all duration-200 hover:border-primary hover:text-primary font-[family-name:var(--font-body)]"
                  aria-label={`Add ${item.name} to cart`}
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
