"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const collections = [
  {
    id: 1,
    title: "Spring Collection",
    description: "Lightweight fabrics meet timeless silhouettes",
    image: "/spring-professional-women-s-workwear-collection.jpg",
  },
  {
    id: 2,
    title: "Executive Line",
    description: "Commanding presence in every detail",
    image: "/executive-women-s-suits-luxury-office.jpg",
  },
  {
    id: 3,
    title: "Evening Professional",
    description: "From boardroom to cocktail hour",
    image: "/elegant-evening-professional-women-s-attire.jpg",
  },
]

export function CollectionCarousel() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % collections.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % collections.length)
  }

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + collections.length) % collections.length)
  }

  return (
    <section ref={ref} className="py-32 bg-[#0f1f3d]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[#d4af37] text-sm tracking-[0.3em] uppercase mb-4">Seasonal Collections</p>
          <h2 className="font-serif text-4xl md:text-6xl text-[#f5f1e8]">Curated for You</h2>
        </motion.div>

        <div className="relative rounded-3xl overflow-hidden">
          {/* Carousel */}
          <div className="relative h-[600px]">
            {collections.map((collection, index) => (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0 }}
                animate={{
                  opacity: index === currentIndex ? 1 : 0,
                  scale: index === currentIndex ? 1 : 1.1,
                }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <div className="relative h-full w-full">
                  <img
                    src={collection.image || "/placeholder.svg"}
                    alt={collection.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-[#0a1628]/50 to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-12 text-center">
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={index === currentIndex ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.3 }}
                      className="text-[#d4af37] text-sm tracking-[0.3em] uppercase mb-4"
                    >
                      {collection.title}
                    </motion.p>
                    <motion.h3
                      initial={{ opacity: 0, y: 20 }}
                      animate={index === currentIndex ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.5 }}
                      className="font-serif text-4xl md:text-5xl text-[#f5f1e8] mb-4"
                    >
                      {collection.description}
                    </motion.h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <button
            onClick={goToPrev}
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full border border-[#f5f1e8]/30 text-[#f5f1e8] hover:bg-[#d4af37] hover:border-[#d4af37] hover:text-[#0a1628] transition-all duration-300 z-10 backdrop-blur-sm"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full border border-[#f5f1e8]/30 text-[#f5f1e8] hover:bg-[#d4af37] hover:border-[#d4af37] hover:text-[#0a1628] transition-all duration-300 z-10 backdrop-blur-sm"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
            {collections.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "bg-[#d4af37] w-8" : "bg-[#f5f1e8]/30 w-2"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
