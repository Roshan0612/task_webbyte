'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ShoppingCart, User, Search, Menu, X } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const cartCount = useCartStore((state) => state.getCartCount())

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <header className="bg-primary sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="font-bold text-2xl text-white flex-shrink-0">
            Logo
          </Link>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-md mx-auto">
            <div className="w-full relative">
              <input
                type="text"
                placeholder="Search for products..."
                className="w-full px-4 py-2 bg-white bg-opacity-20 text-white placeholder-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-white"
              />
              <Search className="absolute right-3 top-2.5 text-gray-200" size={20} />
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            {/* Cart Icon */}
            <Link href="/cart" className="relative p-2 hover:bg-white hover:bg-opacity-10 rounded transition">
              <ShoppingCart size={24} className="text-white" />
              {mounted && cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Profile Icon */}
            <button className="p-2 hover:bg-white hover:bg-opacity-10 rounded transition hidden md:block">
              <User size={24} className="text-white" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 hover:bg-white hover:bg-opacity-10 rounded transition"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} className="text-white" /> : <Menu size={24} className="text-white" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {isMenuOpen && (
          <div className="md:hidden mt-3">
            <input
              type="text"
              placeholder="Search for products..."
              className="w-full px-4 py-2 bg-white bg-opacity-20 text-white placeholder-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>
        )}
      </div>
    </header>
  )
}
