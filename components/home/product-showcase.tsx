"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const products = [
  {
    id: 1,
    name: "The Executive Blazer",
    category: "Blazers",
    price: "$895",
    image: "/luxury-navy-blue-blazer-on-model.jpg",
  },
  {
    id: 2,
    name: "The Power Suit",
    category: "Suits",
    price: "$1,495",
    image: "/elegant-charcoal-grey-women-s-suit.jpg",
  },
  {
    id: 3,
    name: "The Boardroom Dress",
    category: "Dresses",
    price: "$795",
    image: "/sophisticated-black-midi-dress-professional.jpg",
  },
]

export function ProductShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-32 px-6 lg:px-8 bg-[#0a1628]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-[#d4af37] text-sm tracking-[0.3em] uppercase mb-4">Signature Collection</p>
          <h2 className="font-serif text-4xl md:text-6xl text-[#f5f1e8]">Crafted for Excellence</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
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

                    {/* Hover overlay with rounded button */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-[#0a1628]/60 backdrop-blur-sm flex items-center justify-center"
                    >
                      <span className="inline-flex items-center gap-2 text-[#f5f1e8] text-sm tracking-wider uppercase border-2 border-[#d4af37] bg-[#d4af37]/10 rounded-full px-8 py-3 hover:bg-[#d4af37] hover:text-[#0a1628] transition-all duration-300">
                        View Details
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </motion.div>
                  </div>

                  <div className="p-8">
                    <p className="text-[#d4af37] text-xs tracking-widest uppercase mb-3">{product.category}</p>
                    <h3 className="font-serif text-2xl text-[#f5f1e8] mb-3 group-hover:text-[#d4af37] transition-colors duration-300">
                      {product.name}
                    </h3>
                    <p className="text-[#f5f1e8] text-xl font-medium">{product.price}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
