import { AudioLines, Headphones, LampDesk, Shirt, Smartphone, Watch } from 'lucide-react'

export function enrichProduct(product) {
  const seed = product.id || 1
  const rating = 3.8 + ((seed * 7) % 12) / 10
  const discount = 8 + ((seed * 9) % 32)
  const originalPrice = Number(product.price) * (1 + discount / 100)
  const reviews = 120 + seed * 27

  return {
    ...product,
    rating: Number(rating.toFixed(1)),
    reviews,
    discount,
    originalPrice: Number(originalPrice.toFixed(2)),
    badge: seed % 2 === 0 ? 'Best Deal' : 'Trending',
  }
}

export function getCategoryIcon(slug = '') {
  if (slug.includes('audio')) return Headphones
  if (slug.includes('wear')) return Watch
  if (slug.includes('desk')) return LampDesk
  if (slug.includes('phone')) return Smartphone
  if (slug.includes('fashion')) return Shirt
  return AudioLines
}

export function filterAndSortProducts(products, filters) {
  const maxPrice = filters.priceMax || Infinity
  let result = products.filter((product) => {
    const price = Number(product.price)
    return (
      price <= maxPrice &&
      product.rating >= filters.minRating &&
      (!filters.category || product.category.slug === filters.category || product.category.parent === filters.category)
    )
  })

  if (filters.sort === 'price-asc') result = [...result].sort((a, b) => Number(a.price) - Number(b.price))
  if (filters.sort === 'price-desc') result = [...result].sort((a, b) => Number(b.price) - Number(a.price))
  if (filters.sort === 'popularity') result = [...result].sort((a, b) => b.reviews - a.reviews)
  if (filters.sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating)

  return result
}

export function chunkProducts(products, size = 5) {
  const chunks = []
  for (let index = 0; index < products.length; index += size) {
    chunks.push(products.slice(index, index + size))
  }
  return chunks
}
