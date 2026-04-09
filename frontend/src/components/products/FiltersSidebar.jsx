import { FormControl, MenuItem, Select, Slider } from '@mui/material'

function FiltersSidebar({ categories, filters, onChange }) {
  return (
    <aside className="space-y-6 rounded-[30px] border border-slate-200/80 bg-white/90 p-5 shadow-[0_18px_50px_rgba(148,163,184,0.14)] dark:border-white/10 dark:bg-[#121b2b]/92">
      <div className="space-y-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">Filters</p>
          <h3 className="mt-2 font-[Poppins] text-xl font-semibold text-slate-950 dark:text-white">Refine selection</h3>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-blue-50 px-3 py-1 font-medium text-blue-700 dark:bg-blue-500/12 dark:text-blue-200">
            Max Rs. {filters.priceMax}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-600 dark:bg-white/8 dark:text-slate-200">
            Rating {filters.minRating}+
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm font-semibold text-slate-800 dark:text-slate-100">
          <span>Max price</span>
          <span>Rs. {filters.priceMax}</span>
        </div>
        <Slider
          min={500}
          max={10000}
          step={250}
          value={filters.priceMax}
          onChange={(_, value) => onChange({ ...filters, priceMax: value })}
          valueLabelDisplay="auto"
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm font-semibold text-slate-800 dark:text-slate-100">
          <span>Minimum rating</span>
          <span>{filters.minRating} star</span>
        </div>
        <Slider
          min={0}
          max={5}
          step={0.5}
          value={filters.minRating}
          onChange={(_, value) => onChange({ ...filters, minRating: value })}
          valueLabelDisplay="auto"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-semibold text-slate-800 dark:text-slate-100">Category</label>
        <FormControl fullWidth size="small">
          <Select
            value={filters.category}
            displayEmpty
            onChange={(event) => onChange({ ...filters, category: event.target.value })}
          >
            <MenuItem value="">All categories</MenuItem>
            {categories.map((category) => (
              <MenuItem key={category.id} value={category.slug}>{category.name}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-semibold text-slate-800 dark:text-slate-100">Sort</label>
        <FormControl fullWidth size="small">
          <Select
            value={filters.sort}
            onChange={(event) => onChange({ ...filters, sort: event.target.value })}
          >
            <MenuItem value="popularity">Popularity</MenuItem>
            <MenuItem value="price-asc">Price low to high</MenuItem>
            <MenuItem value="price-desc">Price high to low</MenuItem>
            <MenuItem value="rating">Top rated</MenuItem>
          </Select>
        </FormControl>
      </div>

      <button
        onClick={() => onChange({ ...filters, priceMax: 10000, minRating: 0, category: '', sort: 'popularity' })}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600 dark:border-white/10 dark:bg-white/6 dark:text-slate-100"
      >
        Reset filters
      </button>
    </aside>
  )
}

export default FiltersSidebar
