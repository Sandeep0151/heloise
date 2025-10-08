"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Link from "next/link"
import { ArrowRight, Award, Truck, Shield } from "lucide-react"

export function BannerSections() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-20 px-6 lg:px-8 bg-[#0a1628]">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Feature Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-3 gap-6"
        >
          <div className="bg-gradient-to-br from-[#0f1f3d] to-[#0a1628] border border-[#d4af37]/20 rounded-3xl p-8 hover:border-[#d4af37]/40 transition-all duration-300">
            <Award className="w-10 h-10 text-[#d4af37] mb-4" />
            <h3 className="font-serif text-xl text-[#f5f1e8] mb-2">Premium Quality</h3>
            <p className="text-[#f5f1e8]/60 text-sm leading-relaxed">
              Handcrafted with the finest materials for lasting elegance
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#0f1f3d] to-[#0a1628] border border-[#d4af37]/20 rounded-3xl p-8 hover:border-[#d4af37]/40 transition-all duration-300">
            <Truck className="w-10 h-10 text-[#d4af37] mb-4" />
            <h3 className="font-serif text-xl text-[#f5f1e8] mb-2">Free Shipping</h3>
            <p className="text-[#f5f1e8]/60 text-sm leading-relaxed">Complimentary delivery on all orders over $500</p>
          </div>

          <div className="bg-gradient-to-br from-[#0f1f3d] to-[#0a1628] border border-[#d4af37]/20 rounded-3xl p-8 hover:border-[#d4af37]/40 transition-all duration-300">
            <Shield className="w-10 h-10 text-[#d4af37] mb-4" />
            <h3 className="font-serif text-xl text-[#f5f1e8] mb-2">Lifetime Guarantee</h3>
            <p className="text-[#f5f1e8]/60 text-sm leading-relaxed">We stand behind every piece we create</p>
          </div>
        </motion.div>

        {/* Promotional Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#d4af37] to-[#b8941f] p-12 md:p-16"
        >
          <div className="relative z-10 max-w-3xl">
            <p className="text-[#0a1628] text-sm tracking-widest uppercase mb-4 font-medium">Limited Time Offer</p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#0a1628] mb-6">Discover Your Perfect Fit</h2>
            <p className="text-[#0a1628]/80 text-lg mb-8 leading-relaxed">
              Book a complimentary styling consultation and receive 15% off your first purchase
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-[#0a1628] text-[#d4af37] px-8 py-4 rounded-full text-sm tracking-wider uppercase font-medium hover:bg-[#0f1f3d] transition-all duration-300"
            >
              Book Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="absolute right-0 top-0 w-1/3 h-full opacity-10">
            <div className="absolute inset-0 bg-[url('/pattern.svg')] bg-repeat" />
          </div>
        </motion.div>

        {/* Collection Highlight Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid md:grid-cols-2 gap-6"
        >
          <div className="relative overflow-hidden rounded-3xl group cursor-pointer">
            <img
              src="/luxury-navy-blue-blazer-on-model.jpg"
              alt="Blazers Collection"
              className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-[#0a1628]/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <p className="text-[#d4af37] text-xs tracking-widest uppercase mb-2">New Arrivals</p>
              <h3 className="font-serif text-3xl text-[#f5f1e8] mb-4">Blazer Collection</h3>
              <Link
                href="/shop?category=blazers"
                className="inline-flex items-center gap-2 text-[#f5f1e8] text-sm tracking-wider uppercase hover:text-[#d4af37] transition-colors duration-300"
              >
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl group cursor-pointer">
            <img
              src="/elegant-charcoal-grey-women-s-suit.jpg"
              alt="Suits Collection"
              className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-[#0a1628]/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <p className="text-[#d4af37] text-xs tracking-widest uppercase mb-2">Bestsellers</p>
              <h3 className="font-serif text-3xl text-[#f5f1e8] mb-4">Power Suits</h3>
              <Link
                href="/shop?category=suits"
                className="inline-flex items-center gap-2 text-[#f5f1e8] text-sm tracking-wider uppercase hover:text-[#d4af37] transition-colors duration-300"
              >
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
