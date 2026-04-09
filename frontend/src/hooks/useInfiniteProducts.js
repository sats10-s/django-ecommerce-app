import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { fetchProducts } from '../api/catalog'
import { enrichProduct, filterAndSortProducts } from '../lib/catalog'

export function useInfiniteProducts(query, category) {
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState([])
  const [hasMore, setHasMore] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const sentinelRef = useRef(null)

  useEffect(() => {
    setPage(1)
    setPages([])
    setHasMore(true)
  }, [query, category])

  useEffect(() => {
    let ignore = false

    async function load() {
      if (!hasMore) return
      setLoading(true)
      setError('')
      try {
        const data = await fetchProducts({ page, q: query || undefined, category: category || undefined })
        if (ignore) return
        setPages((current) => [...current, ...data.results.map(enrichProduct)])
        setHasMore(Boolean(data.next))
      } catch (requestError) {
        if (!ignore) setError(requestError.message)
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    load()
    return () => {
      ignore = true
    }
  }, [page, query, category, hasMore])

  useEffect(() => {
    const node = sentinelRef.current
    if (!node || !hasMore) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !loading) {
          setPage((current) => current + 1)
        }
      },
      { rootMargin: '300px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [hasMore, loading])

  const uniqueProducts = useMemo(() => {
    const map = new Map()
    pages.forEach((item) => map.set(item.slug, item))
    return [...map.values()]
  }, [pages])

  const getVisibleProducts = useCallback(
    (filters) => filterAndSortProducts(uniqueProducts, filters),
    [uniqueProducts],
  )

  return { products: uniqueProducts, getVisibleProducts, loading, error, hasMore, sentinelRef }
}
