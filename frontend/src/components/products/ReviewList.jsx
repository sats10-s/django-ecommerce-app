const reviewTemplates = [
  { name: 'Aarav', title: 'Worth the spend', body: 'Packaging, finish quality, and day-to-day experience all feel premium.' },
  { name: 'Sneha', title: 'Very polished product', body: 'Looks better in person and the buying experience felt smooth end to end.' },
  { name: 'Riya', title: 'Great value for premium design', body: 'Delivery estimate, product visuals, and offers section made the decision easy.' },
]

function ReviewList({ product }) {
  return (
    <section className="space-y-4 rounded-[30px] border border-slate-200/80 bg-white/80 p-6 shadow-[0_18px_50px_rgba(148,163,184,0.14)] dark:border-white/8 dark:bg-white/6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">Ratings & reviews</p>
        <h3 className="mt-2 font-[Poppins] text-2xl font-semibold">What shoppers are saying</h3>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {reviewTemplates.map((review) => (
          <article key={review.name} className="rounded-[24px] border border-slate-100 bg-slate-50/80 p-5 dark:border-white/6 dark:bg-slate-900/60">
            <p className="text-sm font-semibold text-slate-950 dark:text-white">{review.title}</p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{review.body} {product.name} feels ready for repeat purchase.</p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">{review.name}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ReviewList
