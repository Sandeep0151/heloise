"use client"

import { motion, useScroll, useTransform, useInView } from "framer-motion"
import { useRef } from "react"
import Link from "next/link"

export function BrandStory() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])

  return (
    <section ref={ref} className="relative py-32 overflow-hidden bg-[#0a1628]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#d4af37] text-sm tracking-[0.3em] uppercase mb-6">Our Philosophy</p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#f5f1e8] mb-8 leading-tight">
              Where Craftsmanship Meets Contemporary Design
            </h2>
            <p className="text-[#f5f1e8]/70 text-lg leading-relaxed mb-6">
              At ÉLÉVÉ, we believe that professional attire should empower, not constrain. Each piece in our collection
              is meticulously crafted from the finest materials, designed to move with you through your day.
            </p>
            <p className="text-[#f5f1e8]/70 text-lg leading-relaxed mb-8">
              From the boardroom to evening engagements, our garments are engineered for the woman who refuses to
              compromise between style and substance.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-[#d4af37] text-sm tracking-widest uppercase hover:gap-4 transition-all duration-300"
            >
              Discover Our Story
              <span className="text-xl">→</span>
            </Link>
          </motion.div>

          <motion.div style={{ y }} className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-[3/4] overflow-hidden"
            >
              <img src="/luxury-fashion-atelier-craftsmanship-detail.jpg" alt="Craftsmanship" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-transparent to-transparent opacity-40" />
            </motion.div>

            {/* Decorative element */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute -bottom-8 -right-8 w-64 h-64 border border-[#d4af37]/20 -z-10"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
