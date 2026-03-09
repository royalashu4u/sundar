'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { CartProvider, useCart } from '@/context/CartContext'
import Link from 'next/link'
import Image from 'next/image'
import { Trash2, ArrowLeft, Plus, Minus } from 'lucide-react'

export default function CartPage() {
  return (
    <CartProvider>
      <Header />
      <main>
        <CartContent />
      </main>
      <Footer />
    </CartProvider>
  )
}

function CartContent() {
  const { cart, removeFromCart, updateQuantity } = useCart()

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = cart.length > 0 ? 500 : 0
  const tax = Math.round(subtotal * 0.05)
  const total = subtotal + shipping + tax

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Title */}
      <div className="mb-8">
        <h1 className="text-4xl font-playfair font-bold text-foreground mb-2">
          Shopping Cart
        </h1>
        <p className="text-muted-foreground font-poppins">
          {cart.length} item{cart.length !== 1 ? 's' : ''} in your cart
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-lg text-muted-foreground font-poppins mb-8">
            Your cart is empty
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-lg font-poppins font-semibold hover:opacity-90 transition-opacity"
          >
            <ArrowLeft size={20} />
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-card rounded-lg border border-border p-4 sm:p-6 flex gap-4"
                >
                  {/* Image */}
                  <div className="relative w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 bg-secondary rounded-lg overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/product/${item.id}`}
                      className="block mb-2"
                    >
                      <h3 className="font-playfair font-semibold text-lg text-foreground hover:text-primary transition-colors line-clamp-2">
                        {item.name}
                      </h3>
                    </Link>

                    {item.color && (
                      <p className="text-sm text-muted-foreground font-poppins mb-1">
                        Color: {item.color}
                      </p>
                    )}
                    {item.size && (
                      <p className="text-sm text-muted-foreground font-poppins mb-3">
                        Size: {item.size}
                      </p>
                    )}

                    <div className="flex items-center justify-between">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 bg-secondary rounded-lg p-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-muted rounded transition-colors"
                        >
                          <Minus size={16} className="text-foreground" />
                        </button>
                        <span className="w-6 text-center font-poppins text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-muted rounded transition-colors"
                        >
                          <Plus size={16} className="text-foreground" />
                        </button>
                      </div>

                      {/* Price & Remove */}
                      <div className="text-right">
                        <p className="font-playfair font-bold text-lg text-primary mb-2">
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </p>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-600 hover:text-red-700 transition-colors flex items-center gap-1 font-poppins text-sm"
                        >
                          <Trash2 size={16} />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-poppins font-semibold mt-8 transition-colors"
            >
              <ArrowLeft size={20} />
              Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg border border-border p-6 sticky top-20 space-y-6">
              <h2 className="text-2xl font-playfair font-bold text-foreground">
                Order Summary
              </h2>

              {/* Summary Lines */}
              <div className="space-y-3 pb-6 border-b border-border">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground font-poppins">Subtotal</span>
                  <span className="font-poppins font-medium">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground font-poppins">Shipping</span>
                  <span className="font-poppins font-medium">
                    {shipping === 0 ? 'Free' : `₹${shipping}`}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground font-poppins">Tax (5%)</span>
                  <span className="font-poppins font-medium">
                    ₹{tax.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center">
                <span className="text-lg font-playfair font-bold text-foreground">
                  Total
                </span>
                <span className="text-2xl font-playfair font-bold text-primary">
                  ₹{total.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Checkout Button */}
              <Link
                href="/checkout"
                className="w-full bg-primary text-white py-3 rounded-lg font-poppins font-semibold hover:opacity-90 transition-opacity text-center"
              >
                Proceed to Checkout
              </Link>

              {/* Promo Code */}
              <div className="pt-4 border-t border-border">
                <input
                  type="text"
                  placeholder="Enter promo code"
                  className="w-full px-4 py-2 bg-secondary border border-border rounded-lg font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button className="w-full mt-2 py-2 bg-secondary hover:bg-muted border border-border rounded-lg font-poppins text-sm font-medium transition-colors">
                  Apply Code
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
