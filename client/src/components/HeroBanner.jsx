import {Calendar, Briefcase, MapPin, RotateCcw, ArrowUpRight} from "lucide-react";

const HeroBanner = ({
  filters,
  filterOptions,
  onFilterChange,
  onResetFilters,
  totalVendors,
}) => {
  const hasActiveFilters = filters.event || filters.category || filters.city;

  const handleExploreClick = () => {
    const section = document.getElementById("vendor-listings");
    if (section) {
      section.scrollIntoView({behavior: "smooth"});
    }
  };

  return (
    <section className="relative overflow-hidden bg-maroon-dark text-white">
      {/* Background Image with Warm Dark Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-maroon-dark/70 to-black/50" />

      {/* Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-amber-200 text-xs uppercase tracking-widest mb-5">
            <span>The Event Journey Starts Here</span>
            {totalVendors > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-amber-400 text-maroon-dark font-semibold">
                {totalVendors}+ Verified Vendors
              </span>
            )}
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-white">
            Your Wedding.
          </h1>
          <p className="font-serif italic text-lg sm:text-xl text-amber-100/90 mt-3">
            Your Vision.
          </p>
          <p className="mt-4 text-sm sm:text-base text-gray-200 leading-relaxed max-w-xl">
            Discover extraordinary event and wedding vendors, plan every detail, and
            create a celebration that feels entirely yours — all in one place.
          </p>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleExploreClick}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-maroon hover:bg-maroon-dark border border-maroon text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Explore Vendors
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="#categories"
              className="inline-flex items-center px-6 py-3 rounded-md border border-white/50 hover:bg-white/10 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Browse Categories
            </a>
          </div>
        </div>

        {/* Banner Search Filters (Event, Vendor, City) */}
        <div className="mt-12 bg-white text-gray-800 rounded-xl shadow-xl p-4 sm:p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            {/* Event Filter */}
            <div>
              <label
                htmlFor="filter-event"
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5"
              >
                <Calendar className="w-3.5 h-3.5 text-maroon" />
                Event
              </label>
              <select
                id="filter-event"
                value={filters.event}
                onChange={e => onFilterChange("event", e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2.5 text-sm text-gray-800 focus:border-maroon focus:bg-white focus:outline-none"
              >
                <option value="">All Events</option>
                {filterOptions.events.map(ev => (
                  <option key={ev} value={ev}>
                    {ev}
                  </option>
                ))}
              </select>
            </div>

            {/* Vendor Category Filter */}
            <div>
              <label
                htmlFor="filter-category"
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5"
              >
                <Briefcase className="w-3.5 h-3.5 text-maroon" />
                Vendor
              </label>
              <select
                id="filter-category"
                value={filters.category}
                onChange={e => onFilterChange("category", e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2.5 text-sm text-gray-800 focus:border-maroon focus:bg-white focus:outline-none"
              >
                <option value="">All Vendor Categories</option>
                {filterOptions.categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* City Filter */}
            <div>
              <label
                htmlFor="filter-city"
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5"
              >
                <MapPin className="w-3.5 h-3.5 text-maroon" />
                City
              </label>
              <select
                id="filter-city"
                value={filters.city}
                onChange={e => onFilterChange("city", e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2.5 text-sm text-gray-800 focus:border-maroon focus:bg-white focus:outline-none"
              >
                <option value="">All Cities</option>
                {filterOptions.cities.map(city => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleExploreClick}
                className="flex-1 py-2.5 px-4 rounded-lg bg-maroon hover:bg-maroon-dark text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Find Vendors
              </button>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  title="Reset Filters"
                  className="p-2.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
