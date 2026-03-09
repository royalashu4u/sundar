'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { CartProvider } from '@/context/CartContext'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'
import { useState } from 'react'

export default function ContactPage() {
  return (
    <CartProvider>
      <Header />
      <main>
        <ContactContent />
      </main>
      <Footer />
    </CartProvider>
  )
}

function ContactContent() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 3000)
  }

  return (
    <>
      {/* Hero Section */}
      <section className="bg-secondary py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-6">
            Get in Touch
          </h1>
          <p className="text-lg text-muted-foreground font-poppins">
            We'd love to hear from you. Reach out to us with any questions, feedback, or inquiries.
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Phone size={20} className="text-primary" />
                </div>
                <h3 className="font-playfair font-semibold text-foreground">Phone</h3>
              </div>
              <p className="text-muted-foreground font-poppins ml-12">
                <a href="tel:+91-XXXXXXXXXX" className="hover:text-primary transition-colors">
                  +91-XXXXXXXXXX
                </a>
              </p>
              <p className="text-sm text-muted-foreground font-poppins ml-12">
                Available Mon-Fri, 10AM-6PM IST
              </p>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Mail size={20} className="text-primary" />
                </div>
                <h3 className="font-playfair font-semibold text-foreground">Email</h3>
              </div>
              <p className="text-muted-foreground font-poppins ml-12">
                <a
                  href="mailto:hello@sundarvatika.com"
                  className="hover:text-primary transition-colors"
                >
                  hello@sundarvatika.com
                </a>
              </p>
              <p className="text-sm text-muted-foreground font-poppins ml-12">
                Response within 24 hours
              </p>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <MapPin size={20} className="text-primary" />
                </div>
                <h3 className="font-playfair font-semibold text-foreground">Location</h3>
              </div>
              <p className="text-muted-foreground font-poppins ml-12">
                Sundar Vatika Artisan Studio
                <br />
                India
              </p>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <MessageCircle size={20} className="text-primary" />
                </div>
                <h3 className="font-playfair font-semibold text-foreground">Chat Support</h3>
              </div>
              <p className="text-muted-foreground font-poppins ml-12">
                Live chat available
                <br />
                on our website
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-card rounded-lg border border-border p-8">
            <h2 className="text-2xl font-playfair font-bold text-foreground mb-6">
              Send us a Message
            </h2>

            {isSubmitted ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                <p className="text-green-800 font-poppins font-semibold mb-2">
                  Thank you for your message!
                </p>
                <p className="text-green-700 font-poppins text-sm">
                  We'll get back to you as soon as possible.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-poppins font-medium text-foreground mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-secondary border border-border rounded-lg font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    placeholder="Your name"
                  />
                </div>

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
                    className="w-full px-4 py-2 bg-secondary border border-border rounded-lg font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-poppins font-medium text-foreground mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-secondary border border-border rounded-lg font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    placeholder="How can we help?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-poppins font-medium text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2 bg-secondary border border-border rounded-lg font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-white py-3 rounded-lg font-poppins font-semibold hover:opacity-90 transition-opacity"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-card rounded-lg border border-border p-8 mt-16">
          <h2 className="text-2xl font-playfair font-bold text-foreground mb-8">
            Frequently Asked Questions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                q: 'What is your return policy?',
                a: 'We offer hassle-free returns within 30 days of purchase. Items must be in original condition.',
              },
              {
                q: 'How long does shipping take?',
                a: 'Standard shipping takes 5-7 business days within India. International orders take 10-14 days.',
              },
              {
                q: 'Do you offer custom orders?',
                a: 'Yes! We offer custom designs for bulk orders. Contact our team for more information.',
              },
              {
                q: 'Are your scarves sustainable?',
                a: 'Yes, we use eco-friendly materials and fair trade practices. All our production is ethical and sustainable.',
              },
            ].map((faq, index) => (
              <div key={index}>
                <h3 className="font-playfair font-semibold text-foreground mb-2">
                  {faq.q}
                </h3>
                <p className="text-muted-foreground font-poppins text-sm leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
