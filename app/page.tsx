"use client"

import { useScroll, useTransform } from "framer-motion"
import { HeroSection } from "@/components/home/hero-section"
import { ProductShowcase } from "@/components/home/product-showcase"
import { BannerSections } from "@/components/home/banner-sections"
import { CollectionCarousel } from "@/components/home/collection-carousel"
import { BrandStory } from "@/components/home/brand-story"
import { Footer } from "@/components/footer"

export default function HomePage() {
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])

  return (
    <main className="bg-[#0a1628] text-[#f5f1e8]">
      <HeroSection />
      <BannerSections />
      <ProductShowcase />
      <CollectionCarousel />
      <BrandStory />
      <Footer />
    </main>
  )
}
