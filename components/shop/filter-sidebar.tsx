"use client"

interface FilterSidebarProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
  priceRange: [number, number]
  onPriceRangeChange: (range: [number, number]) => void
}

const categories = [
  { id: "all", label: "All Products" },
  { id: "suits", label: "Suits" },
  { id: "blazers", label: "Blazers" },
  { id: "dresses", label: "Dresses" },
]

export function FilterSidebar({
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
}: FilterSidebarProps) {
  return (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h3 className="text-[#d4af37] text-sm tracking-widest uppercase mb-6">Categories</h3>
        <div className="space-y-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`block w-full text-left text-sm transition-colors duration-300 ${
                selectedCategory === category.id ? "text-[#d4af37]" : "text-[#f5f1e8]/70 hover:text-[#f5f1e8]"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-[#d4af37] text-sm tracking-widest uppercase mb-6">Price Range</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm text-[#f5f1e8]/70">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
          <input
            type="range"
            min="0"
            max="2000"
            step="100"
            value={priceRange[1]}
            onChange={(e) => onPriceRangeChange([priceRange[0], Number.parseInt(e.target.value)])}
            className="w-full h-1 bg-[#f5f1e8]/20 rounded-lg appearance-none cursor-pointer accent-[#d4af37]"
          />
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h3 className="text-[#d4af37] text-sm tracking-widest uppercase mb-6">Sizes</h3>
        <div className="flex flex-wrap gap-2">
          {["XS", "S", "M", "L", "XL"].map((size) => (
            <button
              key={size}
              className="w-12 h-12 flex items-center justify-center border border-[#f5f1e8]/30 text-[#f5f1e8]/70 text-sm hover:border-[#d4af37] hover:text-[#d4af37] transition-all duration-300"
            >
              {size}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
