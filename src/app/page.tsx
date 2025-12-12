'use client'

import { useState, useMemo } from 'react'
import { PRODUCTS, Product } from '@/data/products'
import ProductCard from '@/components/ProductCard'
import Filters from '@/components/Filters'

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedPrice, setSelectedPrice] = useState({ min: 0, max: Infinity })
  const [searchQuery, setSearchQuery] = useState('')

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchCategory = selectedCategory === 'All' || product.category === selectedCategory
      const matchPrice = product.price >= selectedPrice.min && product.price <= selectedPrice.max
      const matchSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchQuery.toLowerCase())

      return matchCategory && matchPrice && matchSearch
    })
  }, [selectedCategory, selectedPrice, searchQuery])

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Product Listing</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <div className="lg:col-span-1">
          <Filters
            onCategoryChange={setSelectedCategory}
            onPriceChange={(min, max) => setSelectedPrice({ min, max })}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            selectedPrice={selectedPrice}
          />
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Results Count */}
          <div className="mb-6">
            <p className="text-gray-600">
              Showing <span className="font-semibold">{filteredProducts.length}</span> products
              {searchQuery && ` matching "${searchQuery}"`}
            </p>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 bg-white rounded-lg shadow-md">
              <p className="text-xl text-gray-500 mb-4">No products found</p>
              <p className="text-gray-400 text-center">
                Try adjusting your filters or search query
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All')
                  setSelectedPrice({ min: 0, max: Infinity })
                  setSearchQuery('')
                }}
                className="mt-6 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
