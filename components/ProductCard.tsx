'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingBag } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { useState } from 'react'

interface ProductCardProps {
  id: string
  name: string
  price: number
  image: string
  rating?: number
  reviews?: number
}

export default function ProductCard({
  id,
  name,
  price,
  image,
  rating = 5,
  reviews = 0,
}: ProductCardProps) {
  const { addToCart, wishlist, toggleWishlist } = useCart()
  const isWishlisted = wishlist.includes(id)
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
    addToCart({
      id,
      name,
      price,
      quantity: 1,
      image,
    })
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <div className="group animate-fade-in">
      <div className="relative bg-secondary rounded-lg overflow-hidden mb-4 transition-all duration-300">
        {/* Product Image */}
        <div className="relative w-full aspect-square">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={handleAddToCart}
            className={`p-3 rounded-full transition-all ${
              isAdded
                ? 'bg-primary text-white'
                : 'bg-white text-primary hover:bg-primary hover:text-white'
            }`}
          >
            <ShoppingBag size={20} />
          </button>
          <button
            onClick={() => toggleWishlist(id)}
            className={`p-3 rounded-full transition-all ${
              isWishlisted
                ? 'bg-primary text-white'
                : 'bg-white text-primary hover:bg-primary hover:text-white'
            }`}
          >
            <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Badge */}
        {reviews > 50 && (
          <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-xs font-playfair font-semibold">
            Best Seller
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <Link href={`/product/${id}`} className="block">
          <h3 className="font-playfair font-semibold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-2">
            {name}
          </h3>
        </Link>

        {/* Rating */}
        {reviews > 0 && (
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-accent text-sm">
                  {'★'}
                </span>
              ))}
            </div>
            <span className="text-muted-foreground text-xs font-poppins">
              ({reviews} reviews)
            </span>
          </div>
        )}

        {/* Price */}
        <p className="font-playfair text-xl font-bold text-primary">
          ₹{price.toLocaleString('en-IN')}
        </p>
      </div>
    </div>
  )
}
