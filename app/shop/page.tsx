'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'
import { CartProvider } from '@/context/CartContext'
import { products } from '@/lib/products'
import { useState, useMemo } from 'react'
import { ChevronDown } from 'lucide-react'

const CATEGORIES = [
  { id: 'all', label: 'All Products' },
  { id: 'silk', label: 'Silk' },
  { id: 'pashmina', label: 'Pashmina' },
  { id: 'wool', label: 'Wool' },
  { id: 'cotton', label: 'Cotton' },
  { id: 'blend', label: 'Blend' },
]

const SORT_OPTIONS = [
  { id: 'featured', label: 'Featured' },
  { id: 'newest', label: 'Newest' },
  { id: 'price-low', label: 'Price: Low to High' },
  { id: 'price-high', label: 'Price: High to Low' },
  { id: 'rating', label: 'Top Rated' },
]

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedSort, setSelectedSort] = useState('featured')
  const [priceRange, setPriceRange] = useState([0, 10000])
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === selectedCategory)
    }

    // Filter by price
    filtered = filtered.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1])

    // Sort
    const sorted = [...filtered]
    switch (selectedSort) {
      case 'newest':
        sorted.reverse()
        break
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0))
        break
      default:
        break
    }

    return sorted
  }, [selectedCategory, selectedSort, priceRange])

  return (
    <CartProvider>
      <Header />
      <main>
        {/* Page Header */}
        <section className="bg-secondary border-b border-border py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-2">
              Our Collection
            </h1>
            <p className="text-muted-foreground font-poppins">
              {filteredAndSortedProducts.length} products found
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar - Desktop */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              {/* Category Filter */}
              <div className="mb-8">
                <h3 className="font-playfair font-semibold text-lg text-foreground mb-4">
                  Category
                </h3>
                <div className="space-y-3">
                  {CATEGORIES.map((category) => (
                    <label
                      key={category.id}
                      className="flex items-center gap-3 cursor-pointer hover:text-primary transition-colors"
                    >
                      <input
                        type="radio"
                        name="category"
                        value={category.id}
                        checked={selectedCategory === category.id}
                        onChange={() => setSelectedCategory(category.id)}
                        className="w-4 h-4 accent-primary"
                      />
                      <span className="font-poppins text-sm text-foreground">
                        {category.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="pb-8 border-b border-border">
                <h3 className="font-playfair font-semibold text-lg text-foreground mb-4">
                  Price Range
                </h3>
                <div className="space-y-4">
                  <div>
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], parseInt(e.target.value)])
                      }
                      className="w-full accent-primary"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-poppins text-sm text-muted-foreground">
                      ₹{priceRange[0].toLocaleString('en-IN')}
                    </span>
                    <span className="font-poppins text-sm text-muted-foreground">
                      ₹{priceRange[1].toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Top Bar */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                {/* Mobile Filter Toggle */}
                <button
                  onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
                  className="lg:hidden px-4 py-2 bg-secondary border border-border rounded-lg font-poppins text-sm font-medium hover:bg-muted transition-colors flex items-center gap-2"
                >
                  Filters
                  <ChevronDown size={16} className={`transition-transform ${isMobileFilterOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Sort Dropdown */}
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground font-poppins">Sort by:</span>
                  <select
                    value={selectedSort}
                    onChange={(e) => setSelectedSort(e.target.value)}
                    className="px-4 py-2 bg-secondary border border-border rounded-lg font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Mobile Filters */}
              {isMobileFilterOpen && (
                <div className="lg:hidden mb-8 p-4 bg-secondary rounded-lg border border-border">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-playfair font-semibold text-foreground mb-2">
                        Category
                      </h4>
                      <div className="space-y-2">
                        {CATEGORIES.map((category) => (
                          <label
                            key={category.id}
                            className="flex items-center gap-2 cursor-pointer"
                          >
                            <input
                              type="radio"
                              value={category.id}
                              checked={selectedCategory === category.id}
                              onChange={() => setSelectedCategory(category.id)}
                              className="w-4 h-4 accent-primary"
                            />
                            <span className="font-poppins text-sm">{category.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <h4 className="font-playfair font-semibold text-foreground mb-2">
                        Price Range
                      </h4>
                      <input
                        type="range"
                        min="0"
                        max="10000"
                        value={priceRange[1]}
                        onChange={(e) =>
                          setPriceRange([priceRange[0], parseInt(e.target.value)])
                        }
                        className="w-full accent-primary"
                      />
                      <div className="flex justify-between text-xs text-muted-foreground mt-2">
                        <span>₹{priceRange[0]}</span>
                        <span>₹{priceRange[1]}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Products Grid */}
              {filteredAndSortedProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredAndSortedProducts.map((product) => (
                    <ProductCard key={product.id} {...product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-lg text-muted-foreground font-poppins">
                    No products found matching your criteria.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </CartProvider>
  )
}
