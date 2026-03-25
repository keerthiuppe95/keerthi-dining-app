import Image from "next/image"

const featuredDishes = [
  {
    name: "Seared Wagyu Tenderloin",
    description: "With truffle jus, roasted bone marrow, and seasonal vegetables",
    price: "$68",
    image: "/images/dish-1.jpg",
  },
  {
    name: "Pan-Roasted Sea Bass",
    description: "Crispy skin, saffron beurre blanc, fennel, and citrus segments",
    price: "$54",
    image: "/images/dish-2.jpg",
  },
  {
    name: "Wild Mushroom Risotto",
    description: "Arborio rice, porcini, chanterelles, aged parmesan, and truffle oil",
    price: "$42",
    image: "/images/dish-3.jpg",
  },
  {
    name: "Pan-Roasted Sea Bass1",
    description: "Crispy skin, saffron beurre blanc, fennel, and citrus segments",
    price: "$54",
    image: "/images/dish-2.jpg",
  },
  {
    name: "Wild Mushroom Risotto1",
    description: "Arborio rice, porcini, chanterelles, aged parmesan, and truffle oil",
    price: "$42",
    image: "/images/dish-3.jpg",
  },
]

export function FeaturedDishes() {
  return (
    <section className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-primary font-[family-name:var(--font-body)] font-light">
            Culinary Highlights
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
            Featured Dishes
          </h2>
        </div>

        {/* Dishes grid */}
        <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-3">
          {featuredDishes.map((dish) => (
            <div
              key={dish.name}
              className="group overflow-hidden border border-border bg-card transition-all duration-300 hover:border-primary/50"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-4 p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-foreground">
                    {dish.name}
                  </h3>
                  <span className="text-lg font-bold text-primary font-[family-name:var(--font-body)]">
                    {dish.price}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground font-[family-name:var(--font-body)]">
                  {dish.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
