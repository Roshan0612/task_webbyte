'use client'

import { useState } from 'react'
import { ArrowLeft, Star, Minus, Plus } from 'lucide-react'
import Link from 'next/link'
import { PRODUCTS } from '@/data/products'
import { useCartStore } from '@/store/cartStore'
import { notFound } from 'next/navigation'

interface ProductDetailPageProps {
  params: {
    id: string
  }
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = PRODUCTS.find((p) => p.id === params.id)
  const [quantity, setQuantity] = useState(1)
  const [isAdded, setIsAdded] = useState(false)
  const addToCart = useCartStore((state) => state.addToCart)

  if (!product) {
    notFound()
  }

  const handleQuantityChange = (value: number) => {
    const newQuantity = quantity + value
    if (newQuantity >= 1) {
      setQuantity(newQuantity)
    }
  }

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity,
    })
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Link href="/" className="flex items-center gap-2 text-primary hover:opacity-80 mb-8">
        <ArrowLeft size={20} />
        Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="w-full h-96 bg-gray-200 rounded-lg overflow-hidden">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="bg-white rounded-lg shadow-md p-6">
          {/* Category Badge */}
          <span className="inline-block bg-primary text-white px-3 py-1 rounded-full text-sm mb-4">
            {product.category}
          </span>

          {/* Product Title */}
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.title}</h1>

          {/* Rating */}
          {product.rating && (
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={
                      i < Math.floor(product.rating!)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }
                  />
                ))}
              </div>
              <span className="text-gray-600">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>
          )}

          {/* Price */}
          <p className="text-4xl font-bold text-primary mb-6">${product.price}</p>

          {/* Description */}
          <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>

          {/* Brand */}
          {product.brand && (
            <div className="mb-6">
              <p className="text-sm text-gray-600">
                <span className="font-semibold">Brand:</span> {product.brand}
              </p>
            </div>
          )}

          {/* Divider */}
          <hr className="mb-6" />

          {/* Quantity Selector */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Quantity
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg w-fit">
              <button
                onClick={() => handleQuantityChange(-1)}
                className="p-2 hover:bg-gray-100 transition"
              >
                <Minus size={20} />
              </button>
              <span className="px-6 font-semibold text-lg">{quantity}</span>
              <button
                onClick={() => handleQuantityChange(1)}
                className="p-2 hover:bg-gray-100 transition"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className={`w-full py-3 rounded-lg font-semibold text-lg text-white transition duration-300 mb-4 ${
              isAdded
                ? 'bg-green-500 hover:bg-green-600'
                : 'bg-primary hover:bg-primary-dark'
            }`}
          >
            {isAdded ? '✓ Added to Cart' : 'Add to Cart'}
          </button>

          {/* Continue Shopping */}
          <Link
            href="/"
            className="block w-full py-3 rounded-lg font-semibold text-center text-primary border-2 border-primary hover:bg-primary hover:text-white transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>

      {/* Additional Info Section */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Features */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Features</h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-primary rounded-full"></span>
              High quality product
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-primary rounded-full"></span>
              Competitive pricing
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-primary rounded-full"></span>
              Fast shipping available
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-primary rounded-full"></span>
              30-day return policy
            </li>
          </ul>
        </div>

        {/* Shipping Info */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Shipping Information</h2>
          <div className="space-y-3 text-gray-700">
            <p>
              <span className="font-semibold">Free Shipping:</span> On orders over $50
            </p>
            <p>
              <span className="font-semibold">Delivery Time:</span> 5-7 business days
            </p>
            <p>
              <span className="font-semibold">Returns:</span> Free returns within 30 days
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
