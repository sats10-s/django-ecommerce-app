import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const defaultSlides = [
  {
    id: 1,
    title: 'Shop the latest deals with a cleaner browsing experience.',
    body: 'Discover products, compare offers, and move from search to checkout without clutter.',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 2,
    title: 'Find products faster with clear sections and better discovery.',
    body: 'Built for modern shopping with simple navigation, filters, and stronger product focus.',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 3,
    title: 'Browse, compare, and buy with a smoother storefront flow.',
    body: 'Responsive layouts, cleaner product cards, and a more readable shopping interface.',
    image: 'https://images.unsplash.com/photo-1511556820780-d912e42b4980?auto=format&fit=crop&w=1600&q=80',
  },
]

function HeroCarousel() {
  const MotionDiv = motion.div
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % defaultSlides.length)
    }, 4200)
    return () => window.clearInterval(timer)
  }, [])

  const slide = defaultSlides[index]

  return (
    <section className="relative overflow-hidden rounded-[36px] border border-white/50 bg-slate-950 text-white shadow-[0_40px_120px_rgba(15,23,42,0.24)] dark:border-white/8">
      <AnimatePresence mode="wait">
        <MotionDiv
          key={slide.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative min-h-[460px]"
        >
          <img src={slide.image} alt={slide.title} className="absolute inset-0 h-full w-full object-cover opacity-70" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,0.92)_0%,rgba(2,6,23,0.4)_55%,rgba(2,6,23,0.68)_100%)]" />
          <div className="relative z-10 flex h-full min-h-[460px] flex-col justify-between p-8 lg:p-12">
            <div className="max-w-2xl space-y-5">
              <span className="inline-flex rounded-full border border-white/16 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.22em] text-blue-100">
                Online shopping
              </span>
              <h1 className="max-w-xl font-[Poppins] text-4xl font-semibold leading-[0.98] md:text-6xl">
                {slide.title}
              </h1>
              <p className="max-w-lg text-sm text-slate-200 md:text-base">{slide.body}</p>
              <div className="flex flex-wrap gap-3">
                <Link to="/products" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.02]">
                  Explore products <ArrowRight size={16} />
                </Link>
                <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-5 py-3 text-sm font-semibold text-white">
                  Open account
                </Link>
              </div>
            </div>
            <div className="flex gap-2">
              {defaultSlides.map((item, slideIndex) => (
                <button
                  key={item.id}
                  onClick={() => setIndex(slideIndex)}
                  className={`h-2 rounded-full transition-all ${slideIndex === index ? 'w-12 bg-white' : 'w-6 bg-white/35'}`}
                />
              ))}
            </div>
          </div>
        </MotionDiv>
      </AnimatePresence>
    </section>
  )
}

export default HeroCarousel
