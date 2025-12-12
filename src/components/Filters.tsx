'use client'

import { useState, useCallback } from 'react'
import { ChevronDown } from 'lucide-react'
import { CATEGORIES, PRICE_RANGES } from '@/data/products'

interface FiltersProps {
  onCategoryChange: (category: string) => void
  onPriceChange: (min: number, max: number) => void
  onSearchChange: (query: string) => void
  selectedCategory: string
  selectedPrice: { min: number; max: number }
}

export default function Filters({
  onCategoryChange,
  onPriceChange,
  onSearchChange,
  selectedCategory,
  selectedPrice,
}: FiltersProps) {
  const [expandedCategories, setExpandedCategories] = useState({
    category: true,
    price: true,
  })

  const toggleSection = (section: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  return (
    <div className="bg-primary rounded-lg shadow-md p-6 h-fit sticky top-20 text-white">
      <h2 className="text-xl font-bold text-white mb-6">Filters</h2>

      {/* Search Input */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search products..."
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full px-3 py-2 border border-white border-opacity-30 rounded bg-white bg-opacity-10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white text-sm"
        />
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('category')}
          className="flex items-center justify-between w-full mb-3 font-semibold text-white"
        >
          Category
          <ChevronDown
            size={20}
            className={`transition-transform ${expandedCategories.category ? 'rotate-180' : ''}`}
          />
        </button>

        {expandedCategories.category && (
          <div className="space-y-2">
            {CATEGORIES.map((category) => (
              <label key={category} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  value={category}
                  checked={selectedCategory === category}
                  onChange={() => onCategoryChange(category)}
                  className="w-4 h-4 text-white rounded focus:ring-2 focus:ring-white"
                />
                <span className="ml-3 text-white text-sm">{category}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Range Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('price')}
          className="flex items-center justify-between w-full mb-3 font-semibold text-white"
        >
          Price Range
          <ChevronDown
            size={20}
            className={`transition-transform ${expandedCategories.price ? 'rotate-180' : ''}`}
          />
        </button>

        {expandedCategories.price && (
          <div className="space-y-2">
            {PRICE_RANGES.map((range) => (
              <label key={range.label} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="price"
                  checked={selectedPrice.min === range.min && selectedPrice.max === range.max}
                  onChange={() => onPriceChange(range.min, range.max)}
                  className="w-4 h-4 text-white rounded focus:ring-2 focus:ring-white"
                />
                <span className="ml-3 text-white text-sm">{range.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Reset Filters Button */}
      <button
        onClick={() => {
          onCategoryChange('All')
          onPriceChange(0, Infinity)
          onSearchChange('')
        }}
        className="w-full py-2 bg-white bg-opacity-20 text-white rounded-lg font-medium hover:bg-opacity-30 transition"
      >
        Reset Filters
      </button>
    </div>
  )
}
