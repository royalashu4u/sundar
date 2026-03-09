'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { CartProvider, useCart } from '@/context/CartContext'
import { products, getProductById } from '@/lib/products'
import { useState } from 'react'
import { Heart, ShoppingBag, Share2, ChevronLeft } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import ProductCard from '@/components/ProductCard'

export default function ProductPage({ params }: { params: { id: string } }) {
  return (
    <CartProvider>
      <Header />
      <main>
        <ProductContent id={params.id} />
      </main>
      <Footer />
    </CartProvider>
  )
}

function ProductContent({ id }: { id: string }) {
  const product = getProductById(id)
  const { addToCart, wishlist, toggleWishlist } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '')
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '')
  const [selectedImage, setSelectedImage] = useState(0)
  const [isAdded, setIsAdded] = useState(false)
  const isWishlisted = wishlist.includes(product?.id || '')

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <p className="text-xl text-muted-foreground font-poppins">Product not found</p>
      </div>
    )
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.image,
      color: selectedColor,
      size: selectedSize,
    })
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  const galleryImages = [product.image, ...product.gallery]

  return (
    <>
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2">
        <Link href="/shop" className="flex items-center gap-1 text-primary hover:text-primary/80 font-poppins text-sm">
          <ChevronLeft size={16} />
          Back to Shop
        </Link>
      </div>

      {/* Product Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative bg-secondary rounded-lg overflow-hidden aspect-square">
              <Image
                src={galleryImages[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>

            {/* Thumbnail Gallery */}
            {galleryImages.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {galleryImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index ? 'border-primary' : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} view ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <h1 className="text-4xl font-playfair font-bold text-foreground mb-2">
                {product.name}
              </h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex">
                  {[...Array(product.rating)].map((_, i) => (
                    <span key={i} className="text-accent">
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-sm text-muted-foreground font-poppins">
                  {product.reviews} reviews
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="pb-6 border-b border-border">
              <p className="text-4xl font-playfair font-bold text-primary">
                ₹{product.price.toLocaleString('en-IN')}
              </p>
              {product.inStock ? (
                <p className="text-sm text-green-600 font-poppins mt-2">In Stock</p>
              ) : (
                <p className="text-sm text-red-600 font-poppins mt-2">Out of Stock</p>
              )}
            </div>

            {/* Description */}
            <p className="text-foreground font-poppins leading-relaxed">
              {product.description}
            </p>

            {/* Product Info */}
            <div className="space-y-3 pb-6 border-b border-border">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground font-poppins text-sm">Material:</span>
                <span className="text-foreground font-poppins font-medium">{product.material}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground font-poppins text-sm">Weight:</span>
                <span className="text-foreground font-poppins font-medium">{product.weight}</span>
              </div>
              <div className="space-y-2">
                <span className="text-muted-foreground font-poppins text-sm block">Care Instructions:</span>
                <ul className="list-disc list-inside space-y-1">
                  {product.care.map((instruction, index) => (
                    <li key={index} className="text-foreground font-poppins text-sm">
                      {instruction}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Options */}
            {product.colors.length > 1 && (
              <div>
                <label className="block text-sm font-poppins font-medium text-foreground mb-2">
                  Color
                </label>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 rounded-lg border-2 font-poppins text-sm transition-all ${
                        selectedColor === color
                          ? 'border-primary bg-primary text-white'
                          : 'border-border hover:border-primary text-foreground'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.sizes.length > 1 && (
              <div>
                <label className="block text-sm font-poppins font-medium text-foreground mb-2">
                  Size
                </label>
                <div className="flex gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-lg border-2 font-poppins text-sm transition-all ${
                        selectedSize === size
                          ? 'border-primary bg-primary text-white'
                          : 'border-border hover:border-primary text-foreground'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <label className="block text-sm font-poppins font-medium text-foreground mb-2">
                Quantity
              </label>
              <div className="flex items-center gap-4 bg-secondary rounded-lg p-2 w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 hover:bg-muted rounded transition-colors"
                >
                  −
                </button>
                <span className="w-8 text-center font-poppins font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1 hover:bg-muted rounded transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`flex-1 py-3 rounded-lg font-poppins font-semibold transition-all flex items-center justify-center gap-2 ${
                  isAdded
                    ? 'bg-green-600 text-white'
                    : product.inStock
                      ? 'bg-primary text-white hover:opacity-90'
                      : 'bg-muted text-muted-foreground cursor-not-allowed'
                }`}
              >
                <ShoppingBag size={20} />
                {isAdded ? 'Added!' : product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>

              <button
                onClick={() => toggleWishlist(product.id)}
                className={`px-4 py-3 rounded-lg border-2 transition-all ${
                  isWishlisted
                    ? 'bg-primary text-white border-primary'
                    : 'border-border text-foreground hover:border-primary'
                }`}
              >
                <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>

              <button className="px-4 py-3 rounded-lg border-2 border-border text-foreground hover:border-primary transition-all">
                <Share2 size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-3xl font-playfair font-bold text-foreground mb-8">
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} {...p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
