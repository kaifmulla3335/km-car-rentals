/**
 * src/pages/Cars/index.jsx  — Steps 3
 * Full fleet listing with search, filters, sorting
 */
import { useState, useMemo } from 'react'
import { Helmet } from 'react-helmet-async'
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import { useCars } from '../../hooks/useCars'
import CarCard from '../../components/cards/CarCard'
import SkeletonCard from '../../components/common/SkeletonCard'
import EmptyState from '../../components/common/EmptyState'
import { Link } from 'react-router-dom'
import { BRANDS, CATEGORIES, FUEL_TYPES, TRANSMISSIONS } from '../../data/cars'

const SORT_OPTIONS = [
  { value: 'default',    label: 'Default' },
  { value: 'price_asc',  label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Top Rated' },
]

const PRICE_RANGES = [
  { label: 'All', min: 0, max: Infinity },
  { label: 'Under ₹1,500', min: 0, max: 1500 },
  { label: '₹1,500–₹3,000', min: 1500, max: 3000 },
  { label: '₹3,000–₹6,000', min: 3000, max: 6000 },
  { label: '₹6,000+', min: 6000, max: Infinity },
]

const INITIAL_FILTERS = { brand: '', category: '', fuelType: '', transmission: '', priceRange: 0, search: '', sort: 'default' }

export default function Cars() {
  const { cars, loading, error } = useCars()
  const [filters, setFilters] = useState(INITIAL_FILTERS)
  const [showFilters, setShowFilters] = useState(false)

  const set = (key, val) => setFilters(p => ({ ...p, [key]: val }))
  const reset = () => setFilters(INITIAL_FILTERS)

  const activeFilterCount = [filters.brand, filters.category, filters.fuelType, filters.transmission]
    .filter(Boolean).length + (filters.priceRange > 0 ? 1 : 0)

  const filtered = useMemo(() => {
    let list = [...cars]
    const pr = PRICE_RANGES[filters.priceRange]

    if (filters.search)       list = list.filter(c => c.name.toLowerCase().includes(filters.search.toLowerCase()) || c.brand.toLowerCase().includes(filters.search.toLowerCase()))
    if (filters.brand)        list = list.filter(c => c.brand === filters.brand)
    if (filters.category)     list = list.filter(c => c.category === filters.category)
    if (filters.fuelType)     list = list.filter(c => c.fuelType === filters.fuelType)
    if (filters.transmission) list = list.filter(c => c.transmission === filters.transmission)
    list = list.filter(c => c.pricePerDay >= pr.min && c.pricePerDay <= pr.max)

    if (filters.sort === 'price_asc')  list.sort((a,b) => a.pricePerDay - b.pricePerDay)
    if (filters.sort === 'price_desc') list.sort((a,b) => b.pricePerDay - a.pricePerDay)
    if (filters.sort === 'rating')     list.sort((a,b) => b.rating - a.rating)

    return list
  }, [cars, filters])

  return (
    <>
      <Helmet>
        <title>Our Fleet — KM Car Rentals</title>
        <meta name="description" content="Browse 20+ premium rental cars in Pune. SUVs, sedans, hatchbacks, MPVs and luxury cars." />
      </Helmet>

      <div className="page-wrapper">
        <div className="container-app">
          {/* Header */}
          <div className="mb-8">
            <p className="section-eyebrow">Our Fleet</p>
            <h1 className="section-title mb-2">Find your <span className="text-gradient">perfect</span> drive</h1>
            <p className="text-surface-500 ">
              {loading ? 'Loading cars...' : `${filtered.length} cars available`}
            </p>
          </div>

          {/* Search + controls bar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-400" />
              <input
                className="input-base pl-10"
                placeholder="Search by car name or brand..."
                value={filters.search}
                onChange={e => set('search', e.target.value)}
              />
              {filters.search && (
                <button onClick={() => set('search', '')} className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600">
                  <X size={15} />
                </button>
              )}
            </div>

            <button onClick={() => setShowFilters(p => !p)}
              className="btn-secondary gap-2 relative flex-shrink-0"
            >
              <SlidersHorizontal size={16} />
              Filters
              {activeFilterCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-primary-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <div className="relative flex-shrink-0">
              <select
                value={filters.sort}
                onChange={e => set('sort', e.target.value)}
                className="input-base pr-9 appearance-none cursor-pointer"
              >
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
            </div>
          </div>

          {/* Filter panel */}
          {showFilters && (
            <div className="card p-5 mb-6 animate-fade-in">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-surface-700 ">Filter by</h3>
                {activeFilterCount > 0 && (
                  <button onClick={reset} className="text-xs text-red-500 hover:text-red-600 font-medium">
                    Clear all ({activeFilterCount})
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {[
                  { key: 'brand', label: 'Brand', opts: ['', ...BRANDS] },
                  { key: 'category', label: 'Category', opts: ['', ...CATEGORIES] },
                  { key: 'fuelType', label: 'Fuel Type', opts: ['', ...FUEL_TYPES] },
                  { key: 'transmission', label: 'Transmission', opts: ['', ...TRANSMISSIONS] },
                ].map(({ key, label, opts }) => (
                  <div key={key}>
                    <label className="label-base">{label}</label>
                    <div className="relative">
                      <select value={filters[key]} onChange={e => set(key, e.target.value)}
                        className="input-base pr-8 appearance-none cursor-pointer text-xs py-2"
                      >
                        {opts.map(o => <option key={o} value={o}>{o || `All ${label}s`}</option>)}
                      </select>
                      <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
                    </div>
                  </div>
                ))}
                <div>
                  <label className="label-base">Price Range</label>
                  <div className="relative">
                    <select value={filters.priceRange} onChange={e => set('priceRange', Number(e.target.value))}
                      className="input-base pr-8 appearance-none cursor-pointer text-xs py-2"
                    >
                      {PRICE_RANGES.map((r, i) => <option key={i} value={i}>{r.label}</option>)}
                    </select>
                    <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Grid */}
          {error && (
            <div className="card p-6 text-center text-red-500">{error}</div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState
              icon="🔍"
              title="No cars found"
              description="Try adjusting your filters or search terms."
              action={<button onClick={reset} className="btn-primary">Clear Filters</button>}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in">
              {filtered.map(car => <CarCard key={car.id} car={car} />)}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
