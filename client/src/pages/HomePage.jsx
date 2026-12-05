import {useState, useEffect} from "react";
import {Loader2, AlertCircle, RotateCcw, Users} from "lucide-react";
import Header from "../components/Header";
import HeroBanner from "../components/HeroBanner";
import CategoryStrip from "../components/CategoryStrip";
import TopVendorsSlider from "../components/TopVendorsSlider";
import VendorCard from "../components/VendorCard";
import WhatsAppButton from "../components/WhatsAppButton";
import Footer from "../components/Footer";
import {fetchVendors, fetchFilterOptions} from "../services/vendorApi.js";

const HomePage = () => {
  const [vendors, setVendors] = useState([]);
  const [topVendors, setTopVendors] = useState([]);
  const [totalVendors, setTotalVendors] = useState(0);

  const [filterOptions, setFilterOptions] = useState({
    cities: [],
    categories: [],
    events: [],
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filters, setFilters] = useState({
    event: "",
    category: "",
    city: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Debounce header search input (300ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch filter dropdown options & top vendors
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const [optionsData, topRes] = await Promise.all([
          fetchFilterOptions(),
          fetchVendors({topOnly: true}),
        ]);
        setFilterOptions(optionsData);
        setTopVendors(topRes.data);
      } catch (err) {
        console.error("Error loading initial metadata:", err.message);
      }
    };

    loadInitialData();
  }, []);

  // Fetch vendor listings whenever search or filters change
  useEffect(() => {
    const loadVendors = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await fetchVendors({
          search: debouncedSearch,
          event: filters.event,
          category: filters.category,
          city: filters.city,
        });

        setVendors(res.data);
        setTotalVendors(res.totalVendors);
      } catch (err) {
        setError(err.message || "Unable to load vendors. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadVendors();
  }, [debouncedSearch, filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({...prev, [key]: value}));
  };

  const handleResetAll = () => {
    setSearchQuery("");
    setDebouncedSearch("");
    setFilters({event: "", category: "", city: ""});
  };

  const hasActiveQuery =
    Boolean(debouncedSearch) ||
    Boolean(filters.event) ||
    Boolean(filters.category) ||
    Boolean(filters.city);

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="flex-1">
        <HeroBanner
          filters={filters}
          filterOptions={filterOptions}
          onFilterChange={handleFilterChange}
          onResetFilters={handleResetAll}
          totalVendors={totalVendors}
        />

        <CategoryStrip
          selectedCategory={filters.category}
          onSelectCategory={handleFilterChange}
        />

        <TopVendorsSlider vendors={topVendors} />

        {/* Main Vendor Listings Grid */}
        <section id="vendor-listings" className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header + Total Vendor Count */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                  Explore Directory
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold text-gray-900">
                  All Event &amp; Wedding Vendors
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-sm text-gray-700 shadow-xs">
                  <Users className="w-4 h-4 text-maroon" />
                  <span>
                    Showing <strong className="text-maroon">{vendors.length}</strong> of{" "}
                    <strong className="text-gray-900">{totalVendors}</strong> total
                    vendors
                  </span>
                </div>

                {hasActiveQuery && (
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-maroon text-white text-xs font-semibold hover:bg-maroon-dark transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Clear Filters
                  </button>
                )}
              </div>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex flex-col items-center justify-center py-20 text-gray-500">
                <Loader2 className="w-8 h-8 animate-spin text-maroon mb-3" />
                <p className="text-sm font-medium">Loading vendors...</p>
              </div>
            )}

            {/* Error State */}
            {!loading && error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center max-w-lg mx-auto">
                <AlertCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                <p className="text-sm font-semibold text-red-800">{error}</p>
                <p className="text-xs text-red-600 mt-1">
                  Make sure your Node.js server is running on port 5000.
                </p>
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && vendors.length === 0 && (
              <div className="bg-white border border-gray-200 rounded-xl p-10 text-center max-w-lg mx-auto">
                <h3 className="font-serif text-xl font-bold text-gray-900">
                  No matching vendors found
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Try adjusting your search term or clearing the selected filters.
                </p>
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-maroon text-white text-sm font-semibold hover:bg-maroon-dark transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Show All Vendors
                </button>
              </div>
            )}

            {/* Vendor Cards Grid */}
            {!loading && !error && vendors.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {vendors.map(vendor => (
                  <VendorCard key={vendor._id} vendor={vendor} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default HomePage;
