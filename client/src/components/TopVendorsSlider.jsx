import {useRef} from "react";
import {ChevronLeft, ChevronRight, Star, MapPin, Award} from "lucide-react";

const TopVendorsSlider = ({vendors}) => {
  const sliderRef = useRef(null);

  if (!vendors || vendors.length === 0) {
    return null;
  }

  const scroll = direction => {
    if (!sliderRef.current) return;
    const scrollAmount = direction === "left" ? -340 : 340;
    sliderRef.current.scrollBy({left: scrollAmount, behavior: "smooth"});
  };

  return (
    <section id="top-vendors" className="bg-white py-14 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Scroll Arrows */}
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              Featured &amp; Verified
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-gray-900">
              Top Vendors &amp; Brands
            </h2>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scroll("left")}
              aria-label="Scroll left"
              className="p-2.5 rounded-full border border-gray-300 text-gray-700 hover:bg-maroon hover:text-white hover:border-maroon transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              aria-label="Scroll right"
              className="p-2.5 rounded-full border border-gray-300 text-gray-700 hover:bg-maroon hover:text-white hover:border-maroon transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontally Scrollable Container */}
        <div
          ref={sliderRef}
          className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth no-scrollbar"
        >
          {vendors.map(vendor => (
            <article
              key={vendor._id}
              className="min-w-[270px] sm:min-w-[300px] max-w-[300px] snap-start bg-cream rounded-xl overflow-hidden border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow shrink-0 flex flex-col"
            >
              {/* Image + Badge */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={vendor.image}
                  alt={vendor.name}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-maroon/90 text-amber-200 text-[11px] font-semibold">
                  <Award className="w-3 h-3" />
                  Top Vendor
                </span>
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 text-gray-900 text-xs font-semibold shadow-sm">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {vendor.rating?.toFixed(1)}
                </span>
              </div>

              {/* Card Details */}
              <div className="p-4 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-maroon">
                    {vendor.category}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-bold text-gray-900 line-clamp-1">
                    {vendor.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-gray-600">
                    <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    {vendor.city}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-200/70 flex items-center justify-between">
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-gray-500">
                      Starting from
                    </span>
                    <span className="text-sm font-bold text-gray-900">
                      ₹{vendor.startingPrice?.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <a
                    href={`https://wa.me/${vendor.whatsappNumber}?text=${encodeURIComponent(
                      `Hi ${vendor.name}, I found your listing on HarEvent and would like to inquire about your services.`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-md bg-maroon text-white text-xs font-medium hover:bg-maroon-dark transition-colors"
                  >
                    Inquire
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopVendorsSlider;
