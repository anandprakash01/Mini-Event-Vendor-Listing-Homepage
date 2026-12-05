import {MapPin, Star, MessageCircle} from "lucide-react";

const VendorCard = ({vendor}) => {
  const whatsappUrl = `https://wa.me/${vendor.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${vendor.name}, I saw your profile on HarEvent and would like to know more about your ${vendor.category} packages.`,
  )}`;

  return (
    <article className="bg-white rounded-xl overflow-hidden border border-gray-200/80 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col">
      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-gray-100">
        <img
          src={vendor.image}
          alt={vendor.name}
          loading="lazy"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />

        {/* Category Badge */}
        <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-maroon/90 text-white text-[11px] font-medium backdrop-blur-xs">
          {vendor.category}
        </span>

        {/* Rating Badge */}
        <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 text-gray-900 text-xs font-semibold shadow-sm">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          {vendor.rating?.toFixed(1)}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="font-serif text-xl font-bold text-gray-900 line-clamp-1">
            {vendor.name}
          </h3>

          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-gray-500">
            <MapPin className="w-3.5 h-3.5 text-maroon shrink-0" />
            {vendor.city}
          </p>

          {vendor.description && (
            <p className="mt-2.5 text-xs text-gray-600 line-clamp-2 leading-relaxed">
              {vendor.description}
            </p>
          )}

          {/* Event Type Tags */}
          {vendor.eventTypes?.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {vendor.eventTypes.slice(0, 3).map(ev => (
                <span
                  key={ev}
                  className="px-2 py-0.5 rounded bg-cream border border-amber-200/80 text-[11px] text-gray-700"
                >
                  {ev}
                </span>
              ))}
              {vendor.eventTypes.length > 3 && (
                <span className="px-2 py-0.5 rounded bg-gray-100 text-[11px] text-gray-500">
                  +{vendor.eventTypes.length - 3} more
                </span>
              )}
            </div>
          )}
        </div>

        {/* Footer: Price & WhatsApp Inquiry */}
        <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-gray-400">
              Starting Price
            </span>
            <span className="text-base font-bold text-gray-900">
              ₹{vendor.startingPrice?.toLocaleString("en-IN")}
            </span>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
};

export default VendorCard;
