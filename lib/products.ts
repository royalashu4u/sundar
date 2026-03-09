export interface Product {
  id: string
  name: string
  price: number
  description: string
  image: string
  gallery: string[]
  colors: string[]
  sizes: string[]
  material: string
  weight: string
  care: string[]
  rating: number
  reviews: number
  inStock: boolean
  category: string
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Royal Silk Scarf - Crimson Rose',
    price: 4500,
    description:
      'An exquisite hand-woven silk scarf featuring traditional Indian motifs in vibrant crimson tones. Perfect for adding elegance to any ensemble.',
    image: 'https://images.unsplash.com/photo-1614008375890-cb53b6c5f8d5?w=500&h=500&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1614008375890-cb53b6c5f8d5?w=800&fit=crop',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&fit=crop',
      'https://images.unsplash.com/photo-1485960994840-3804c33042b2?w=800&fit=crop',
    ],
    colors: ['Crimson', 'Navy', 'Gold'],
    sizes: ['Regular', 'Large'],
    material: '100% Mulberry Silk',
    weight: '150g',
    care: ['Dry clean only', 'Avoid direct sunlight', 'Store in cool place'],
    rating: 5,
    reviews: 84,
    inStock: true,
    category: 'silk',
  },
  {
    id: '2',
    name: 'Premium Pashmina Blend',
    price: 5900,
    description:
      'Luxurious blend of Pashmina and Silk with intricate gold embroidery. A timeless piece for special occasions.',
    image: 'https://images.unsplash.com/photo-1581622261290-991b38693d1b?w=500&h=500&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1581622261290-991b38693d1b?w=800&fit=crop',
      'https://images.unsplash.com/photo-1609929212910-1a6b05b1c4ca?w=800&fit=crop',
    ],
    colors: ['Ivory', 'Peach', 'Burgundy'],
    sizes: ['Regular', 'Large', 'XL'],
    material: '80% Pashmina, 20% Silk',
    weight: '200g',
    care: ['Hand wash with cold water', 'Use mild soap', 'Air dry flat'],
    rating: 5,
    reviews: 62,
    inStock: true,
    category: 'pashmina',
  },
  {
    id: '3',
    name: 'Kashmiri Wool Scarf',
    price: 3200,
    description:
      'Warm and cozy pure wool scarf with traditional Kashmiri patterns. Perfect for winter elegance.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=500&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&fit=crop',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&fit=crop',
    ],
    colors: ['Gray', 'Brown', 'Black'],
    sizes: ['Regular', 'Large'],
    material: '100% Pure Wool',
    weight: '250g',
    care: ['Dry clean recommended', 'Gently brush fibers'],
    rating: 5,
    reviews: 45,
    inStock: true,
    category: 'wool',
  },
  {
    id: '4',
    name: 'Banarasi Cotton Scarf',
    price: 2800,
    description:
      'Breathable cotton scarf with exquisite Banarasi weaving. Ideal for everyday wear with a touch of tradition.',
    image: 'https://images.unsplash.com/photo-1616655614535-0729a12aa9fe?w=500&h=500&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1616655614535-0729a12aa9fe?w=800&fit=crop',
    ],
    colors: ['White', 'Cream', 'Beige'],
    sizes: ['Regular', 'Large'],
    material: '100% Organic Cotton',
    weight: '120g',
    care: ['Machine wash cold', 'Air dry', 'Low iron if needed'],
    rating: 4.5,
    reviews: 38,
    inStock: true,
    category: 'cotton',
  },
  {
    id: '5',
    name: 'Golden Thread Embroidered Scarf',
    price: 6500,
    description:
      'Hand-embroidered scarf with real gold threads. A collector\'s piece for the most special occasions.',
    image: 'https://images.unsplash.com/photo-1544441893-6173dba999df?w=500&h=500&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1544441893-6173dba999df?w=800&fit=crop',
    ],
    colors: ['Rich Pink', 'Wine Red'],
    sizes: ['Regular'],
    material: 'Silk with Gold Thread Embroidery',
    weight: '180g',
    care: ['Hand wash only', 'Professional dry cleaning recommended'],
    rating: 5,
    reviews: 28,
    inStock: true,
    category: 'silk',
  },
  {
    id: '6',
    name: 'Modern Minimalist Scarf',
    price: 3500,
    description:
      'Contemporary design meets traditional craftsmanship. Versatile scarf perfect for modern wardrobes.',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&fit=crop',
    ],
    colors: ['Charcoal', 'Taupe', 'Slate'],
    sizes: ['Regular', 'Large'],
    material: 'Silk-Cotton Blend',
    weight: '140g',
    care: ['Gentle hand wash', 'Air dry in shade'],
    rating: 4.8,
    reviews: 52,
    inStock: true,
    category: 'blend',
  },
  {
    id: '7',
    name: 'Artisan Tie-Dye Scarf',
    price: 3800,
    description:
      'Uniquely hand-dyed using natural dyes. Each piece is one-of-a-kind with authentic artisanal beauty.',
    image: 'https://images.unsplash.com/photo-1485960994840-3804c33042b2?w=500&h=500&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1485960994840-3804c33042b2?w=800&fit=crop',
    ],
    colors: ['Multi-color', 'Sunset', 'Ocean'],
    sizes: ['Regular', 'Large'],
    material: '100% Organic Cotton',
    weight: '130g',
    care: ['Hand wash separately', 'Cold water only'],
    rating: 4.9,
    reviews: 71,
    inStock: true,
    category: 'cotton',
  },
  {
    id: '8',
    name: 'Luxury Silk-Linen Blend',
    price: 4200,
    description:
      'Premium blend of silk and linen for a lightweight yet luxurious feel. Perfect for transitional seasons.',
    image: 'https://images.unsplash.com/photo-1609929212910-1a6b05b1c4ca?w=500&h=500&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1609929212910-1a6b05b1c4ca?w=800&fit=crop',
    ],
    colors: ['Blush', 'Sage', 'Lavender'],
    sizes: ['Regular', 'Large'],
    material: '60% Silk, 40% Linen',
    weight: '110g',
    care: ['Hand wash', 'Hang dry', 'Iron on low heat'],
    rating: 4.7,
    reviews: 41,
    inStock: true,
    category: 'blend',
  },
  {
    id: '9',
    name: 'Classic Heritage Scarf',
    price: 5200,
    description:
      'Inspired by Mughal art, this scarf celebrates India\'s rich cultural heritage with sophisticated patterns.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&fit=crop',
    ],
    colors: ['Deep Purple', 'Emerald', 'Rust'],
    sizes: ['Large', 'XL'],
    material: 'Silk with Zari Embroidery',
    weight: '170g',
    care: ['Dry clean only'],
    rating: 5,
    reviews: 56,
    inStock: true,
    category: 'silk',
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((product) => product.category === category)
}

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase()
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery)
  )
}
