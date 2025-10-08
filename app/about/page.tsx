"use client"

import { motion, useScroll, useTransform, useInView } from "framer-motion"
import { useRef } from "react"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const storyRef = useRef(null)
  const valuesRef = useRef(null)
  const teamRef = useRef(null)

  const storyInView = useInView(storyRef, { once: true })
  const valuesInView = useInView(valuesRef, { once: true })
  const teamInView = useInView(teamRef, { once: true })

  return (
    <main className="bg-[#0a1628] text-[#f5f1e8] min-h-screen">
      {/* Hero Section with Parallax */}
      <section ref={containerRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0">
          <img
            src="/elegant-professional-woman-in-tailored-navy-suit.jpg"
            alt="About Us"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0a1628]/60" />
        </motion.div>

        <motion.div style={{ opacity }} className="relative z-10 text-center px-6 max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[#d4af37] text-sm tracking-[0.3em] uppercase mb-6"
          >
            Our Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-6xl md:text-8xl text-[#f5f1e8] mb-8 leading-tight"
          >
            Redefining Professional Elegance
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-[#f5f1e8]/80 leading-relaxed"
          >
            Where timeless sophistication meets modern empowerment
          </motion.p>
        </motion.div>
      </section>

      {/* Brand Story */}
      <section ref={storyRef} className="py-32 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <img
                src="/luxury-fashion-atelier-with-elegant-workwear.jpg"
                alt="Our Atelier"
                className="w-full h-[600px] object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-[#d4af37] text-sm tracking-[0.3em] uppercase mb-6">Since 2015</p>
              <h2 className="font-serif text-4xl md:text-5xl text-[#f5f1e8] mb-8 leading-tight">
                Crafted for the Modern Professional
              </h2>
              <div className="space-y-6 text-[#f5f1e8]/70 text-lg leading-relaxed">
                <p>
                  Born from a vision to transform professional attire, we create pieces that empower women to command
                  any room with confidence and grace.
                </p>
                <p>
                  Each garment is meticulously designed and crafted using the finest materials, ensuring not just
                  impeccable style, but lasting quality that stands the test of time.
                </p>
                <p>
                  Our commitment extends beyond fashion—we believe in sustainable practices, ethical production, and
                  creating pieces that become cherished staples in your wardrobe.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="py-32 px-6 lg:px-8 bg-[#0d1d35]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <p className="text-[#d4af37] text-sm tracking-[0.3em] uppercase mb-6">Our Values</p>
            <h2 className="font-serif text-4xl md:text-6xl text-[#f5f1e8] mb-6">What We Stand For</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Excellence",
                description:
                  "Every stitch, every seam, every detail is executed with precision and care. We never compromise on quality.",
              },
              {
                title: "Empowerment",
                description:
                  "Our designs are created to help you feel powerful, confident, and ready to conquer your professional goals.",
              },
              {
                title: "Sustainability",
                description:
                  "We're committed to ethical production practices and sustainable materials that respect our planet.",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group"
              >
                <div className="border border-[#d4af37]/20 p-8 h-full transition-all duration-500 hover:border-[#d4af37] hover:bg-[#d4af37]/5">
                  <h3 className="font-serif text-2xl text-[#d4af37] mb-4 group-hover:text-[#f5f1e8] transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-[#f5f1e8]/70 leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team/Craftsmanship Section */}
      <section ref={teamRef} className="py-32 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={teamInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1"
            >
              <p className="text-[#d4af37] text-sm tracking-[0.3em] uppercase mb-6">Craftsmanship</p>
              <h2 className="font-serif text-4xl md:text-5xl text-[#f5f1e8] mb-8 leading-tight">
                The Art of Tailoring
              </h2>
              <div className="space-y-6 text-[#f5f1e8]/70 text-lg leading-relaxed">
                <p>
                  Our master tailors bring decades of experience to every piece, combining traditional techniques with
                  modern innovation.
                </p>
                <p>
                  From the initial sketch to the final fitting, each garment undergoes rigorous quality checks to ensure
                  it meets our exacting standards.
                </p>
                <p>
                  The result is workwear that doesn't just fit—it transforms, elevating your presence and boosting your
                  confidence.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={teamInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <img
                src="/master-tailor-crafting-luxury-suit.jpg"
                alt="Craftsmanship"
                className="w-full h-[600px] object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
