"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"
import { useRef } from "react"

export function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0])

  return (
    <section ref={ref} className="relative min-h-screen w-full overflow-hidden pt-20">
      <div className="relative h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="z-10"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="inline-flex items-center gap-2 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-full px-6 py-3 mb-8"
              >
                <Sparkles className="w-4 h-4 text-[#d4af37]" />
                <span className="text-[#d4af37] text-sm tracking-wider uppercase">New Collection 2025</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.7 }}
                className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6 leading-[1.1] text-balance"
              >
                Elegance
                <br />
                <span className="text-[#d4af37]">Redefined</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.9 }}
                className="text-[#f5f1e8]/70 text-lg md:text-xl mb-10 max-w-xl leading-relaxed"
              >
                Experience the perfect fusion of timeless sophistication and contemporary design in our exclusive
                collection of premium workwear
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.1 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  href="/shop"
                  className="group inline-flex items-center gap-3 bg-[#d4af37] text-[#0a1628] px-8 py-4 rounded-full text-sm tracking-wider uppercase font-medium hover:bg-[#e5c158] hover:shadow-lg hover:shadow-[#d4af37]/20 transition-all duration-300"
                >
                  Shop Collection
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-3 border border-[#f5f1e8]/30 text-[#f5f1e8] px-8 py-4 rounded-full text-sm tracking-wider uppercase font-medium hover:bg-[#f5f1e8]/5 hover:border-[#d4af37] transition-all duration-300"
                >
                  Our Story
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Image with curved frame */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="relative hidden lg:block"
            >
              <motion.div style={{ y }} className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-[#d4af37]/20 to-transparent rounded-[3rem] blur-2xl" />
                <div className="relative rounded-[3rem] overflow-hidden border border-[#d4af37]/20 shadow-2xl shadow-[#d4af37]/10">
                  <img
                    src="/elegant-woman-in-navy-blue-power-suit-in-modern-of.jpg"
                    alt="Luxury workwear"
                    className="w-full h-[600px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-transparent to-transparent" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
