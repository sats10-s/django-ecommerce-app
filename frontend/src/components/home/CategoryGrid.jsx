import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { getCategoryIcon } from '../../lib/catalog'

function CategoryGrid({ categories = [] }) {
  const MotionDiv = motion.div

  return (
    <section className="space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-600">Categories</p>
          <h2 className="mt-2 font-[Poppins] text-2xl font-semibold">Start with a curated aisle</h2>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-6">
        {categories.map((category, index) => {
          const Icon = getCategoryIcon(category.slug)
          return (
            <MotionDiv key={category.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
              <Link
                to={`/products?category=${category.slug}`}
                className="group flex h-full flex-col justify-between rounded-[28px] border border-slate-200/80 bg-white/75 p-5 shadow-[0_16px_40px_rgba(148,163,184,0.15)] transition duration-200 hover:-translate-y-1 hover:border-blue-300 dark:border-white/8 dark:bg-white/6 dark:shadow-black/20"
              >
                <div className="mb-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-500/14 dark:text-blue-300">
                  <Icon size={20} />
                </div>
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">{category.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Shop the edit</p>
                </div>
              </Link>
            </MotionDiv>
          )
        })}
      </div>
    </section>
  )
}

export default CategoryGrid
