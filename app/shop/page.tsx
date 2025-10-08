"use client"

import { useState } from "react"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ProductGrid } from "@/components/shop/product-grid"
import { FilterSidebar } from "@/components/shop/filter-sidebar"
import { Footer } from "@/components/footer"

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000])
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <main className="bg-[#0a1628] text-[#f5f1e8] min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/luxury-women-s-workwear-boutique-interior.jpg"
            alt="Shop"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/50 via-[#0a1628]/70 to-[#0a1628]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-6"
        >
          <p className="text-[#d4af37] text-sm tracking-[0.3em] uppercase mb-4">Discover Excellence</p>
          <h1 className="font-serif text-5xl md:text-7xl text-[#f5f1e8] mb-6">Our Collection</h1>
          <p className="text-[#f5f1e8]/70 text-lg max-w-2xl mx-auto leading-relaxed">
            Explore our curated selection of premium workwear designed to elevate your professional presence
          </p>
        </motion.div>
      </section>

      {/* Shop Content */}
      <section ref={ref} className="py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Filters */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <FilterSidebar
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                priceRange={priceRange}
                onPriceRangeChange={setPriceRange}
              />
            </motion.div>

            {/* Products */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-3"
            >
              <ProductGrid selectedCategory={selectedCategory} priceRange={priceRange} />
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
