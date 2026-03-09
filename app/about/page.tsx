import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { CartProvider } from '@/context/CartContext'

export default function AboutPage() {
  return (
    <CartProvider>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-secondary py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-6">
              Our Story
            </h1>
            <p className="text-lg text-muted-foreground font-poppins leading-relaxed">
              Sundar Vatika is a celebration of Indian craftsmanship, luxury, and timeless elegance. We connect you with artisans preserving centuries-old weaving traditions.
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-playfair font-bold text-foreground mb-4">
                  Our Mission
                </h2>
                <p className="text-foreground font-poppins leading-relaxed mb-4">
                  To create exquisite, handcrafted scarves that honor Indian heritage while providing artisans with fair employment and sustainable livelihoods. Each scarf tells a story of skill, dedication, and cultural pride.
                </p>
                <p className="text-muted-foreground font-poppins leading-relaxed">
                  We believe luxury should be ethical, beautiful, and purposeful.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-playfair font-bold text-foreground mb-4">
                  Our Vision
                </h2>
                <p className="text-foreground font-poppins leading-relaxed mb-4">
                  To be the world's most trusted luxury scarf brand, celebrated for our commitment to artisanal craftsmanship, sustainability, and social impact. We envision a world where traditional skills are valued and artisans thrive.
                </p>
                <p className="text-muted-foreground font-poppins leading-relaxed">
                  Supporting communities, preserving traditions, one scarf at a time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="bg-card py-20 border-t border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-playfair font-bold text-center text-foreground mb-12">
              Our Values
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: 'Craftsmanship',
                  description: 'We celebrate the artistry and skill of master weavers',
                  icon: '🎨',
                },
                {
                  title: 'Quality',
                  description: 'Premium materials and meticulous attention to detail',
                  icon: '✨',
                },
                {
                  title: 'Sustainability',
                  description: 'Eco-friendly practices and responsible sourcing',
                  icon: '🌿',
                },
                {
                  title: 'Community',
                  description: 'Fair wages and empowerment for artisan communities',
                  icon: '🤝',
                },
              ].map((value, index) => (
                <div key={index} className="text-center">
                  <div className="text-5xl mb-4">{value.icon}</div>
                  <h3 className="text-xl font-playfair font-bold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground font-poppins text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-playfair font-bold text-center text-foreground mb-12">
              Our Journey
            </h2>

            <div className="space-y-8">
              {[
                { year: '2020', title: 'Founded', description: 'Sundar Vatika was founded with a vision to celebrate Indian artistry' },
                { year: '2021', title: 'First Collection', description: 'Launched our debut collection with 50+ artisans' },
                { year: '2022', title: 'Expanded Reach', description: 'Grew to serve customers across India and globally' },
                { year: '2024', title: 'Today', description: 'Partnering with 200+ artisans and celebrating heritage' },
              ].map((milestone, index) => (
                <div key={index} className="flex gap-6 md:gap-12">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-white font-playfair font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-1 pb-8 md:pb-12 border-l border-border md:border-l-0 md:border-t md:border-b-0 relative -left-6">
                    <h3 className="text-2xl font-playfair font-bold text-foreground">
                      {milestone.title}
                    </h3>
                    <p className="text-primary font-poppins font-semibold mb-2">
                      {milestone.year}
                    </p>
                    <p className="text-muted-foreground font-poppins">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="bg-secondary py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-playfair font-bold text-center text-foreground mb-12">
              Our Impact
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { stat: '200+', label: 'Artisans Supported' },
                { stat: '50K+', label: 'Scarves Crafted' },
                { stat: '10+', label: 'Countries Served' },
                { stat: '100%', label: 'Fair Trade Certified' },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <p className="text-5xl font-playfair font-bold text-primary mb-2">
                    {item.stat}
                  </p>
                  <p className="text-foreground font-poppins font-semibold">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-3xl md:text-4xl font-playfair font-bold text-white mb-4">
              Join Our Community
            </h3>
            <p className="text-white/90 font-poppins mb-8 text-lg">
              Be part of a movement supporting artisans and celebrating heritage
            </p>
            <a
              href="/shop"
              className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-poppins font-semibold hover:bg-secondary transition-colors"
            >
              Explore Collection
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </CartProvider>
  )
}
