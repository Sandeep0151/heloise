"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface ProductGridProps {
  selectedCategory: string
  priceRange: [number, number]
}

const allProducts = [
  {
    id: 1,
    name: "The Executive Blazer",
    category: "blazers",
    price: 895,
    image: "/luxury-navy-blue-blazer-on-model.jpg",
  },
  {
    id: 2,
    name: "The Power Suit",
    category: "suits",
    price: 1495,
    image: "/elegant-charcoal-grey-women-s-suit.jpg",
  },
  {
    id: 3,
    name: "The Boardroom Dress",
    category: "dresses",
    price: 795,
    image: "/sophisticated-black-midi-dress-professional.jpg",
  },
  {
    id: 4,
    name: "The Signature Blazer",
    category: "blazers",
    price: 945,
    image: "/tailored-black-women-s-blazer-luxury.jpg",
  },
  {
    id: 5,
    name: "The Classic Suit",
    category: "suits",
    price: 1395,
    image: "/classic-navy-women-s-power-suit.jpg",
  },
  {
    id: 6,
    name: "The Midi Dress",
    category: "dresses",
    price: 695,
    image: "/elegant-midi-dress-professional-women.jpg",
  },
  {
    id: 7,
    name: "The Statement Blazer",
    category: "blazers",
    price: 1095,
    image: "/statement-burgundy-blazer-women.jpg",
  },
  {
    id: 8,
    name: "The Modern Suit",
    category: "suits",
    price: 1595,
    image: "/modern-grey-women-s-suit-tailored.jpg",
  },
  {
    id: 9,
    name: "The Evening Dress",
    category: "dresses",
    price: 895,
    image: "/evening-professional-dress-black.jpg",
  },
]

export function ProductGrid({ selectedCategory, priceRange }: ProductGridProps) {
  const filteredProducts = allProducts.filter((product) => {
    const categoryMatch = selectedCategory === "all" || product.category === selectedCategory
    const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1]
    return categoryMatch && priceMatch
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <p className="text-[#f5f1e8]/70 text-sm">
          Showing {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
        </p>
        <select className="bg-[#0f1f3d] border border-[#f5f1e8]/20 text-[#f5f1e8] text-sm px-6 py-3 rounded-full focus:outline-none focus:border-[#d4af37] cursor-pointer">
          <option>Sort by: Featured</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Newest</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative"
          >
            <Link href={`/shop/${product.id}`}>
              <div className="relative rounded-3xl overflow-hidden bg-[#0f1f3d] border border-[#d4af37]/10 hover:border-[#d4af37]/30 transition-all duration-500 hover:shadow-2xl hover:shadow-[#d4af37]/10">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-transparent to-transparent opacity-60" />

                  {/* Hover overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-[#0a1628]/60 backdrop-blur-sm flex items-center justify-center"
                  >
                    <span className="inline-flex items-center gap-2 text-[#f5f1e8] text-sm tracking-wider uppercase border-2 border-[#d4af37] bg-[#d4af37]/10 rounded-full px-8 py-3 hover:bg-[#d4af37] hover:text-[#0a1628] transition-all duration-300">
                      Quick View
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </motion.div>
                </div>

                <div className="p-8">
                  <p className="text-[#d4af37] text-xs tracking-widest uppercase mb-3">
                    {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                  </p>
                  <h3 className="font-serif text-2xl text-[#f5f1e8] mb-3 group-hover:text-[#d4af37] transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="text-[#f5f1e8] text-xl font-medium">${product.price}</p>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
