import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {Search, Menu, X, User, Store} from "lucide-react";

const Header = ({searchQuery, onSearchChange}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = e => {
    e.preventDefault();
    // Scroll smoothly to vendor listings if already on homepage
    const listingsSection = document.getElementById("vendor-listings");
    if (listingsSection) {
      listingsSection.scrollIntoView({behavior: "smooth"});
    } else {
      navigate("/");
    }
  };

  return (
    <header className="sticky top-0 z-40 shadow-md">
      {/* Top Maroon Utility Bar */}
      <div className="bg-maroon text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex flex-col leading-tight shrink-0">
            <span className="font-serif text-2xl font-bold tracking-wide text-white">
              HarEvent
            </span>
            <span className="text-[10px] text-amber-200/90 tracking-wider uppercase">
              India&apos;s Event &amp; Wedding Market
            </span>
          </Link>

          {/* Header Vendor Name Search (Desktop) */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex flex-1 max-w-md items-center bg-white/10 border border-white/25 rounded-full px-4 py-1.5 focus-within:bg-white focus-within:text-gray-900 transition-colors"
          >
            <Search className="w-4 h-4 text-white/80 mr-2 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => onSearchChange(e.target.value)}
              placeholder="Search vendors by name..."
              className="w-full bg-transparent text-sm text-white placeholder-white/75 focus:text-gray-900 focus:placeholder-gray-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                className="text-xs text-white/80 hover:text-white ml-2"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </form>

          {/* Login Buttons (Desktop) */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Link
              to="/login?role=customer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md border border-white/40 text-white hover:bg-white hover:text-maroon transition-colors"
            >
              <User className="w-3.5 h-3.5" />
              Login as Customer
            </Link>
            <Link
              to="/login?role=vendor"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md bg-amber-400 text-maroon-dark hover:bg-amber-300 transition-colors"
            >
              <Store className="w-3.5 h-3.5" />
              Login as Vendor
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(prev => !prev)}
            className="md:hidden p-2 rounded-md text-white hover:bg-maroon-dark"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Secondary White Navigation Bar (Desktop) */}
      <nav className="hidden md:block bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-11 flex items-center justify-center gap-8 text-sm font-medium text-gray-700">
          <a href="#categories" className="hover:text-maroon transition-colors">
            Categories
          </a>
          <a href="#top-vendors" className="hover:text-maroon transition-colors">
            Top Vendors
          </a>
          <a href="#vendor-listings" className="hover:text-maroon transition-colors">
            All Vendors
          </a>
          <a href="#footer" className="hover:text-maroon transition-colors">
            Contact Us
          </a>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 px-4 py-4 space-y-4">
          {/* Mobile Search */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center bg-gray-100 rounded-lg px-3 py-2"
          >
            <Search className="w-4 h-4 text-gray-500 mr-2 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => onSearchChange(e.target.value)}
              placeholder="Search vendors by name..."
              className="w-full bg-transparent text-sm text-gray-800 focus:outline-none"
            />
          </form>

          {/* Mobile Nav Links */}
          <div className="flex flex-col space-y-2 text-sm font-medium text-gray-700">
            <a
              href="#categories"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-maroon"
            >
              Categories
            </a>
            <a
              href="#top-vendors"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-maroon"
            >
              Top Vendors
            </a>
            <a
              href="#vendor-listings"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-maroon"
            >
              All Vendors
            </a>
          </div>

          {/* Mobile Login Buttons */}
          <div className="flex flex-col gap-2 pt-2 border-t border-gray-100">
            <Link
              to="/login?role=customer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2 text-sm font-medium rounded-md border border-maroon text-maroon hover:bg-maroon hover:text-white transition-colors"
            >
              Login as Customer
            </Link>
            <Link
              to="/login?role=vendor"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2 text-sm font-medium rounded-md bg-maroon text-white hover:bg-maroon-dark transition-colors"
            >
              Login as Vendor
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
