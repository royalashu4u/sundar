'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { CartProvider, useCart } from '@/context/CartContext'
import Link from 'next/link'
import { useState } from 'react'
import { ChevronLeft, CheckCircle } from 'lucide-react'

export default function CheckoutPage() {
  return (
    <CartProvider>
      <Header />
      <main>
        <CheckoutContent />
      </main>
      <Footer />
    </CartProvider>
  )
}

function CheckoutContent() {
  const { cart, clearCart } = useCart()
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  })

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = 500
  const tax = Math.round(subtotal * 0.05)
  const total = subtotal + shipping + tax

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    clearCart()
  }

  if (cart.length === 0 && !isSubmitted) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <p className="text-xl text-muted-foreground font-poppins mb-8">
          Your cart is empty
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-lg font-poppins font-semibold hover:opacity-90 transition-opacity"
        >
          <ChevronLeft size={20} />
          Continue Shopping
        </Link>
      </div>
    )
  }

  if (isSubmitted) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-card rounded-lg border border-border p-8 md:p-12 text-center space-y-6">
          <div className="flex justify-center">
            <CheckCircle size={64} className="text-green-600" />
          </div>
          <h1 className="text-4xl font-playfair font-bold text-foreground">
            Order Confirmed!
          </h1>
          <p className="text-lg text-muted-foreground font-poppins">
            Thank you for your purchase. Your order has been confirmed and will be shipped soon.
          </p>
          <div className="bg-secondary rounded-lg p-6 text-left space-y-3">
            <div>
              <p className="text-sm text-muted-foreground font-poppins">Order Number</p>
              <p className="font-playfair font-bold text-lg text-foreground">
                #SV-{Math.random().toString(36).substr(2, 9).toUpperCase()}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-poppins">Total Amount</p>
              <p className="font-playfair font-bold text-2xl text-primary">
                ₹{total.toLocaleString('en-IN')}
              </p>
            </div>
          </div>
          <p className="text-muted-foreground font-poppins">
            A confirmation email has been sent to your email address.
          </p>
          <Link
            href="/"
            className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-poppins font-semibold hover:opacity-90 transition-opacity"
          >
            Return to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-playfair font-bold text-foreground mb-2">
          Checkout
        </h1>
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-poppins text-sm transition-colors"
        >
          <ChevronLeft size={16} />
          Back to Cart
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Shipping Information */}
            <div className="bg-card rounded-lg border border-border p-6">
              <h2 className="text-2xl font-playfair font-bold text-foreground mb-6">
                Shipping Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-poppins font-medium text-foreground mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-secondary border border-border rounded-lg font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-poppins font-medium text-foreground mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-secondary border border-border rounded-lg font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-poppins font-medium text-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-secondary border border-border rounded-lg font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-poppins font-medium text-foreground mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-secondary border border-border rounded-lg font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-poppins font-medium text-foreground mb-2">
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-secondary border border-border rounded-lg font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-poppins font-medium text-foreground mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-secondary border border-border rounded-lg font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-poppins font-medium text-foreground mb-2">
                    State
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-secondary border border-border rounded-lg font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-poppins font-medium text-foreground mb-2">
                    Pincode
                  </label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-secondary border border-border rounded-lg font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div className="bg-card rounded-lg border border-border p-6">
              <h2 className="text-2xl font-playfair font-bold text-foreground mb-6">
                Payment Information
              </h2>

              <div className="mb-4">
                <label className="block text-sm font-poppins font-medium text-foreground mb-2">
                  Card Number
                </label>
                <input
                  type="text"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  placeholder="1234 5678 9012 3456"
                  required
                  className="w-full px-4 py-2 bg-secondary border border-border rounded-lg font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-poppins font-medium text-foreground mb-2">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    name="expiry"
                    value={formData.expiry}
                    onChange={handleChange}
                    placeholder="MM/YY"
                    required
                    className="w-full px-4 py-2 bg-secondary border border-border rounded-lg font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-poppins font-medium text-foreground mb-2">
                    CVV
                  </label>
                  <input
                    type="text"
                    name="cvv"
                    value={formData.cvv}
                    onChange={handleChange}
                    placeholder="123"
                    required
                    className="w-full px-4 py-2 bg-secondary border border-border rounded-lg font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-white py-3 rounded-lg font-poppins font-semibold hover:opacity-90 transition-opacity"
            >
              Place Order
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-card rounded-lg border border-border p-6 sticky top-20">
            <h2 className="text-2xl font-playfair font-bold text-foreground mb-6">
              Order Summary
            </h2>

            <div className="space-y-4 mb-6 pb-6 border-b border-border max-h-96 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-start gap-2">
                  <div className="flex-1">
                    <p className="font-poppins text-sm font-medium text-foreground line-clamp-2">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted-foreground font-poppins">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="font-poppins font-semibold text-foreground">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-3 pb-6 border-b border-border">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground font-poppins text-sm">Subtotal</span>
                <span className="font-poppins font-medium">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground font-poppins text-sm">Shipping</span>
                <span className="font-poppins font-medium">₹{shipping}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground font-poppins text-sm">Tax (5%)</span>
                <span className="font-poppins font-medium">₹{tax.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <span className="font-playfair font-bold text-foreground">Total</span>
              <span className="text-2xl font-playfair font-bold text-primary">
                ₹{total.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
