import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { cars, brands, types, fuelTypes } from '../data/cars';
import CarCard from '../components/features/CarCard';

export default function Cars() {
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('All');
  const [type, setType] = useState('All');
  const [fuel, setFuel] = useState('All');
  const [maxPrice, setMaxPrice] = useState(30000);
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = [...cars];
    if (search) result = result.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.brand.toLowerCase().includes(search.toLowerCase()));
    if (brand !== 'All') result = result.filter(c => c.brand === brand);
    if (type !== 'All') result = result.filter(c => c.type === type);
    if (fuel !== 'All') result = result.filter(c => c.fuel === fuel);
    result = result.filter(c => c.price <= maxPrice);
    if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);
    else result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    return result;
  }, [search, brand, type, fuel, maxPrice, sortBy]);

  const clearFilters = () => {
    setSearch(''); setBrand('All'); setType('All'); setFuel('All'); setMaxPrice(30000); setSortBy('featured');
  };

  const hasFilters = search || brand !== 'All' || type !== 'All' || fuel !== 'All' || maxPrice < 30000;

  return (
    <div className="max-w-7xl mx-auto px-6 pt-28 pb-20">
      {/* Header */}
      <div className="mb-10">
        <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-2">Our Fleet</p>
        <h1 className="text-4xl font-bold text-white mb-2">Available Vehicles</h1>
        <p className="text-gray-500">Find your perfect ride from our premium collection</p>
      </div>

      {/* Search + Controls */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="flex-1 flex items-center gap-3 bg-dark-700 border border-white/5 rounded-xl px-4 py-3 focus-within:border-primary/40 transition-colors">
          <Search size={16} className="text-gray-500" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name or brand..."
            className="bg-transparent text-white text-sm flex-1 outline-none placeholder-gray-600"
          />
          {search && <button onClick={() => setSearch('')}><X size={14} className="text-gray-500 hover:text-white" /></button>}
        </div>

        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          className="bg-dark-700 border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none [color-scheme:dark] min-w-[160px]"
        >
          <option value="featured">Featured First</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm border transition-all ${showFilters ? 'bg-primary/10 border-primary/30 text-primary' : 'bg-dark-700 border-white/5 text-gray-400 hover:text-white'}`}
        >
          <SlidersHorizontal size={15} /> Filters
          {hasFilters && <span className="w-2 h-2 bg-primary rounded-full" />}
        </button>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="bg-dark-700 border border-white/5 rounded-2xl p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Brand */}
            <div>
              <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-3">Brand</p>
              <div className="flex flex-wrap gap-2">
                {brands.map(b => (
                  <button
                    key={b}
                    onClick={() => setBrand(b)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${brand === b ? 'bg-primary text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white border border-white/5'}`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* Type */}
            <div>
              <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-3">Type</p>
              <div className="flex flex-wrap gap-2">
                {types.map(t => (
                  <button
                    key={t}
                    onClick={() => setType(t)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${type === t ? 'bg-primary text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white border border-white/5'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Fuel */}
            <div>
              <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-3">Fuel Type</p>
              <div className="flex flex-wrap gap-2">
                {fuelTypes.map(f => (
                  <button
                    key={f}
                    onClick={() => setFuel(f)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${fuel === f ? 'bg-primary text-dark-900' : 'bg-dark-800 text-gray-400 hover:text-white border border-white/5'}`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div>
              <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-3">
                Max Price: <span className="text-primary">₹{maxPrice.toLocaleString()}/day</span>
              </p>
              <input
                type="range"
                min={1000}
                max={30000}
                step={500}
                value={maxPrice}
                onChange={e => setMaxPrice(Number(e.target.value))}
                className="w-full accent-primary"
              />
              <div className="flex justify-between text-xs text-gray-600 mt-1">
                <span>₹1K</span><span>₹30K</span>
              </div>
            </div>
          </div>

          {hasFilters && (
            <button onClick={clearFilters} className="mt-4 flex items-center gap-1.5 text-xs text-gray-500 hover:text-primary transition-colors">
              <X size={12} /> Clear all filters
            </button>
          )}
        </div>
      )}

      {/* Results count */}
      <p className="text-gray-500 text-sm mb-6">
        Showing <span className="text-white font-medium">{filtered.length}</span> vehicles
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map(car => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-4xl mb-4">🚗</p>
          <h3 className="text-white font-semibold text-lg mb-2">No cars found</h3>
          <p className="text-gray-500 text-sm mb-5">Try adjusting your filters</p>
          <button onClick={clearFilters} className="btn-gold px-6 py-2.5 rounded-xl text-sm">Clear Filters</button>
        </div>
      )}
    </div>
  );
}
