export interface MenuItem {
  id: string
  name: string
  description: string
  price: string
  image: string
  category: MenuCategory
}

export const menuCategories = ["Starters", "Main Course", "Desserts", "Drinks", "Specials"] as const

export type MenuCategory = (typeof menuCategories)[number]

export const menuItems: MenuItem[] = [
   
  // Specials

  {
    id: "sp1",
    name: "Burrata & Heirloom Tomato",
    description: "Creamy burrata, vine-ripened tomatoes, aged balsamic, basil oil, and toasted pine nuts",
    price: "$24",
    image: "/images/starters.jpg",
    category: "Specials",
  },

    {
    id: "sp2",
    name: "Burrata & Heirloom Tomato",
    description: "Creamy burrata, vine-ripened tomatoes, aged balsamic, basil oil, and toasted pine nuts",
    price: "$24",
    image: "/images/starters.jpg",
    category: "Specials",
  },


  // Starters
  {
    id: "s1",
    name: "Burrata & Heirloom Tomato",
    description: "Creamy burrata, vine-ripened tomatoes, aged balsamic, basil oil, and toasted pine nuts",
    price: "$24",
    image: "/images/starters.jpg",
    category: "Starters",
  },
  {
    id: "s2",
    name: "Tuna Tartare",
    description: "Yellowfin tuna, avocado mousse, sesame crisp, ponzu dressing, and micro herbs",
    price: "$28",
    image: "/images/starters.jpg",
    category: "Starters",
  },
  {
    id: "s3",
    name: "French Onion Soup",
    description: "Slow-cooked caramelised onions, rich beef broth, gruyere crouton, and fresh thyme",
    price: "$18",
    image: "/images/starters.jpg",
    category: "Starters",
  },
  {
    id: "s4",
    name: "Seared Scallops",
    description: "Hand-dived scallops, cauliflower puree, crispy pancetta, and brown butter",
    price: "$32",
    image: "/images/starters.jpg ",
    category: "Starters",
  },
  // Main Course
  {
    id: "m1",
    name: "Seared Wagyu Tenderloin",
    description: "A5 wagyu, truffle jus, roasted bone marrow, and seasonal root vegetables",
    price: "$68",
    image: "/images/main-cource.jpg",
    category: "Main Course",
  },
  {
    id: "m2",
    name: "Pan-Roasted Sea Bass",
    description: "Crispy skin sea bass, saffron beurre blanc, braised fennel, and citrus segments",
    price: "$54",
    image: "/images/main-cource.jpg",
    category: "Main Course",
  },
  {
    id: "m3",
    name: "Rack of Lamb",
    description: "Herb-crusted lamb, rosemary jus, dauphinoise potatoes, and roasted garlic",
    price: "$58",
    image: "/images/main-cource.jpg",
    category: "Main Course",
  },
  {
    id: "m4",
    name: "Wild Mushroom Risotto",
    description: "Arborio rice, porcini, chanterelles, aged parmesan, and white truffle oil",
    price: "$42",
    image: "/images/main-cource.jpg",
    category: "Main Course",
  },
  // Desserts
  {
    id: "d1",
    name: "Dark Chocolate Fondant",
    description: "Valrhona chocolate, molten centre, vanilla bean ice cream, and gold leaf",
    price: "$22",
    image: "/images/desserts.jpg",
    category: "Desserts",
  },
  {
    id: "d2",
    name: "Creme Brulee",
    description: "Classic Tahitian vanilla custard, caramelised sugar, and fresh berries",
    price: "$18",
    image: "/images/desserts.jpg",
    category: "Desserts",
  },
  {
    id: "d3",
    name: "Pistachio Soufle",
    description: "Light pistachio soufle, rose water cream, and candied pistachios",
    price: "$24",
    image: "/images/desserts.jpg",
    category: "Desserts",
  },
  {
    id: "d4",
    name: "Tarte Tatin",
    description: "Caramelised apple tart, puff pastry, calvados ice cream, and spun sugar",
    price: "$20",
    image: "/images/desserts.jpg",
    category: "Desserts",
  },
  // Drinks
  {
    id: "dr1",
    name: "Aurum Gold Martini",
    description: "Grey Goose vodka, elderflower liqueur, champagne, and edible gold flakes",
    price: "$24",
    image: "/images/drinks.jpg",
    category: "Drinks",
  },
  {
    id: "dr2",
    name: "Aged Negroni",
    description: "Barrel-aged gin, Campari, sweet vermouth, and orange zest",
    price: "$22",
    image: "/images/drinks.jpg",
    category: "Drinks",
  },
  {
    id: "dr3",
    name: "Sommelier Selection Wine",
    description: "Hand-picked wine pairing by our sommelier, changes with the season",
    price: "$38",
    image: "/images/drinks.jpg",
    category: "Drinks",
  },
  {
    id: "dr4",
    name: "Espresso Affogato",
    description: "Double-shot espresso poured over artisan vanilla gelato with amaretti",
    price: "$14",
    image: "/images/drinks.jpg",
    category: "Drinks",
  },
]
