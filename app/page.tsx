import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'
import { CartProvider } from '@/context/CartContext'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { products } from '@/lib/products'

export default function Home() {
  const featuredProducts = products.slice(0, 4)

  return (
    <CartProvider>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-secondary to-background py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6">
              <h2 className="text-5xl md:text-7xl font-playfair font-bold text-foreground leading-tight text-pretty">
                Artisanal Luxury <span className="text-primary">Scarves</span>
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground font-poppins max-w-2xl mx-auto leading-relaxed">
                Handcrafted with heritage techniques, each scarf is a celebration of Indian artistry and timeless elegance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link
                  href="/shop"
                  className="bg-primary text-white px-8 py-3 rounded-lg font-poppins font-semibold hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2"
                >
                  Explore Collection
                  <ArrowRight size={20} />
                </Link>
                <Link
                  href="/about"
                  className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-poppins font-semibold hover:bg-primary hover:text-white transition-colors"
                >
                  Our Story
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h3 className="text-4xl font-playfair font-bold text-foreground mb-3">
                Featured Collection
              </h3>
              <p className="text-muted-foreground font-poppins">
                Discover our most coveted pieces
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-poppins font-semibold transition-colors"
              >
                View All Products
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-card py-20 border-t border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-4xl font-playfair font-bold text-center text-foreground mb-12">
              Why Sundar Vatika
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Artisanal Craftsmanship',
                  description:
                    'Each scarf is meticulously hand-woven using traditional techniques passed down through generations.',
                  icon: '🎨',
                },
                {
                  title: 'Premium Materials',
                  description:
                    'We source the finest silks, wools, and natural fibers from across India to ensure unparalleled quality.',
                  icon: '✨',
                },
                {
                  title: 'Ethical Practices',
                  description:
                    'We work directly with artisan communities, ensuring fair wages and sustainable production.',
                  icon: '🌿',
                },
              ].map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h4 className="text-xl font-playfair font-semibold text-foreground mb-3">
                    {feature.title}
                  </h4>
                  <p className="text-muted-foreground font-poppins leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-4xl font-playfair font-bold text-center text-foreground mb-12">
              What Our Customers Say
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: 'Priya Sharma',
                  location: 'New Delhi',
                  testimonial:
                    'The quality and craftsmanship are exceptional. My Sundar Vatika scarf is truly a treasured piece.',
                  rating: 5,
                },
                {
                  name: 'Aarav Patel',
                  location: 'Mumbai',
                  testimonial:
                    'Every detail is perfect. From ordering to delivery, the experience was seamless and delightful.',
                  rating: 5,
                },
                {
                  name: 'Anjali Verma',
                  location: 'Bangalore',
                  testimonial:
                    'I love supporting artisans and knowing the story behind each piece. Highly recommended!',
                  rating: 5,
                },
              ].map((testimonial, index) => (
                <div key={index} className="bg-card p-6 rounded-lg border border-border">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-accent">
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-foreground font-poppins italic mb-4">
                    "{testimonial.testimonial}"
                  </p>
                  <div>
                    <p className="font-playfair font-semibold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground font-poppins">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary py-16 md:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-3xl md:text-4xl font-playfair font-bold text-white mb-4">
              Ready to Elevate Your Style?
            </h3>
            <p className="text-white/90 font-poppins mb-8 text-lg">
              Explore our complete collection and find your perfect scarf today.
            </p>
            <Link
              href="/shop"
              className="bg-white text-primary px-8 py-3 rounded-lg font-poppins font-semibold hover:bg-secondary transition-colors inline-flex items-center justify-center gap-2"
            >
              Shop Now
              <ArrowRight size={20} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </CartProvider>
  )
}
