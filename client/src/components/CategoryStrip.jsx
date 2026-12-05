import {ArrowUpRight} from "lucide-react";

const CATEGORIES = [
  {
    name: "Wedding Venues",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Wedding Caterers",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Bridal Makeup Artist",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Wedding Photographer",
    image:
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Planning & Decoration",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Bridal Mehendi",
    image:
      "https://images.unsplash.com/photo-1610173827002-62c0f1f05d04?auto=format&fit=crop&w=400&q=80",
  },
];

const CategoryStrip = ({selectedCategory, onSelectCategory}) => {
  const handleCategoryClick = categoryName => {
    // Toggle off if already selected, otherwise select it
    const nextCategory = selectedCategory === categoryName ? "" : categoryName;
    onSelectCategory("category", nextCategory);

    if (nextCategory) {
      const section = document.getElementById("vendor-listings");
      if (section) {
        section.scrollIntoView({behavior: "smooth"});
      }
    }
  };

  return (
    <section id="categories" className="bg-cream py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            Make Every Detail Memorable
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
            Discover everything your wedding needs
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-600">
            From the perfect venue to the final finishing touch, find the people and
            services that bring your vision to life.
          </p>
        </div>

        {/* Circular Category Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8">
          {CATEGORIES.map(cat => {
            const isActive = selectedCategory === cat.name;

            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => handleCategoryClick(cat.name)}
                className="group flex flex-col items-center text-center focus:outline-none cursor-pointer"
              >
                <div
                  className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden p-1 transition-all duration-300 ${
                    isActive
                      ? "ring-4 ring-maroon scale-105"
                      : "ring-2 ring-transparent group-hover:ring-maroon/50"
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                <span
                  className={`mt-4 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-maroon font-semibold"
                      : "text-gray-800 group-hover:text-maroon"
                  }`}
                >
                  {cat.name}
                </span>

                <ArrowUpRight
                  className={`w-4 h-4 mt-1 transition-transform duration-200 ${
                    isActive
                      ? "text-maroon translate-x-0.5 -translate-y-0.5"
                      : "text-amber-700/70 group-hover:text-maroon group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryStrip;
