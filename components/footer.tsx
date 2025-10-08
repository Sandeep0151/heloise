import Link from "next/link"
import { Instagram, Facebook, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#0a1628] border-t border-[#d4af37]/20 py-16 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl text-[#f5f1e8] mb-4">ÉLÉVÉ</h3>
            <p className="text-[#f5f1e8]/60 text-sm leading-relaxed">
              Redefining professional elegance for the modern woman.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-[#d4af37] text-sm tracking-widest uppercase mb-4">Shop</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/shop" className="text-[#f5f1e8]/70 hover:text-[#d4af37] transition-colors text-sm">
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=suits"
                  className="text-[#f5f1e8]/70 hover:text-[#d4af37] transition-colors text-sm"
                >
                  Suits
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=blazers"
                  className="text-[#f5f1e8]/70 hover:text-[#d4af37] transition-colors text-sm"
                >
                  Blazers
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=dresses"
                  className="text-[#f5f1e8]/70 hover:text-[#d4af37] transition-colors text-sm"
                >
                  Dresses
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[#d4af37] text-sm tracking-widest uppercase mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-[#f5f1e8]/70 hover:text-[#d4af37] transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#f5f1e8]/70 hover:text-[#d4af37] transition-colors text-sm">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-[#f5f1e8]/70 hover:text-[#d4af37] transition-colors text-sm">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-[#d4af37] text-sm tracking-widest uppercase mb-4">Connect</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center border border-[#f5f1e8]/30 text-[#f5f1e8]/70 hover:border-[#d4af37] hover:text-[#d4af37] transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center border border-[#f5f1e8]/30 text-[#f5f1e8]/70 hover:border-[#d4af37] hover:text-[#d4af37] transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center border border-[#f5f1e8]/30 text-[#f5f1e8]/70 hover:border-[#d4af37] hover:text-[#d4af37] transition-all duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#d4af37]/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#f5f1e8]/50 text-sm">© 2025 ÉLÉVÉ. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-[#f5f1e8]/50 hover:text-[#d4af37] transition-colors text-sm">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-[#f5f1e8]/50 hover:text-[#d4af37] transition-colors text-sm">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
