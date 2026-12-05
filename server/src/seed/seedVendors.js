import Vendor from "../modules/vendor/vendor.model.js";

const sampleVendors = [
  {
    name: "Royal Heritage Palace & Lawns",
    category: "Wedding Venues",
    eventTypes: ["Wedding", "Reception", "Engagement"],
    city: "Jaipur",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80",
    startingPrice: 250000,
    rating: 4.9,
    isTopVendor: true,
    whatsappNumber: "919876543210",
    description:
      "Grand royal palace venue with lush manicured lawns and luxury suites for destination weddings.",
  },
  {
    name: "Shahi Dawat Caterers",
    category: "Wedding Caterers",
    eventTypes: ["Wedding", "Reception", "Sangeet", "Corporate"],
    city: "Indore",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80",
    startingPrice: 1200,
    rating: 4.8,
    isTopVendor: true,
    whatsappNumber: "919876543211",
    description:
      "Authentic North Indian, Rajasthani, and live continental counters crafted for grand celebrations.",
  },
  {
    name: "Neha Kapoor Bridal Studio",
    category: "Bridal Makeup Artist",
    eventTypes: ["Wedding", "Engagement", "Sangeet", "Reception"],
    city: "Delhi",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80",
    startingPrice: 28000,
    rating: 4.9,
    isTopVendor: true,
    whatsappNumber: "919876543212",
    description:
      "Celebrity-trained bridal makeup artist specializing in HD, airbrush, and subtle glam looks.",
  },
  {
    name: "Katha Frames Photography",
    category: "Wedding Photographer",
    eventTypes: ["Wedding", "Engagement", "Sangeet", "Reception"],
    city: "Mumbai",
    image:
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=800&q=80",
    startingPrice: 85000,
    rating: 4.8,
    isTopVendor: true,
    whatsappNumber: "919876543213",
    description:
      "Candid wedding photography and cinematic wedding films capturing raw emotions and timeless stories.",
  },
  {
    name: "Utsav Craft Events & Decor",
    category: "Planning & Decoration",
    eventTypes: ["Wedding", "Engagement", "Sangeet", "Corporate", "Birthday"],
    city: "Udaipur",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
    startingPrice: 150000,
    rating: 4.7,
    isTopVendor: true,
    whatsappNumber: "919876543214",
    description:
      "End-to-end wedding planning, floral mandap setups, and bespoke lighting design.",
  },
  {
    name: "Rajasthani Henna Arts by Meera",
    category: "Bridal Mehendi",
    eventTypes: ["Wedding", "Engagement", "Sangeet"],
    city: "Indore",
    image:
      "https://images.unsplash.com/photo-1610173827002-62c0f1f05d04?auto=format&fit=crop&w=800&q=80",
    startingPrice: 8500,
    rating: 4.8,
    isTopVendor: true,
    whatsappNumber: "919876543215",
    description:
      "Intricate bridal portrait, Rajasthani, and Arabic mehendi designs using 100% organic Sojat henna.",
  },
  {
    name: "Malwa Courtyard & Resorts",
    category: "Wedding Venues",
    eventTypes: ["Wedding", "Reception", "Corporate", "Birthday"],
    city: "Indore",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80",
    startingPrice: 180000,
    rating: 4.6,
    isTopVendor: false,
    whatsappNumber: "919876543216",
    description:
      "Spacious banquet hall and poolside lawn ideal for intimate weddings and corporate galas.",
  },
  {
    name: "DJ Kabir & Beats Crew",
    category: "DJ & Entertainment",
    eventTypes: ["Sangeet", "Reception", "Birthday", "Corporate"],
    city: "Mumbai",
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80",
    startingPrice: 45000,
    rating: 4.7,
    isTopVendor: false,
    whatsappNumber: "919876543217",
    description:
      "High-energy Bollywood, Punjabi, and EDM sets with concert-grade sound and LED dance floors.",
  },
  {
    name: "Spice Route Hospitality",
    category: "Wedding Caterers",
    eventTypes: ["Wedding", "Engagement", "Corporate"],
    city: "Bengaluru",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    startingPrice: 1500,
    rating: 4.6,
    isTopVendor: false,
    whatsappNumber: "919876543218",
    description:
      "Curated South Indian, Mughlai, and pan-Asian wedding menus with white-glove service.",
  },
  {
    name: "Golden Hour Studios",
    category: "Wedding Photographer",
    eventTypes: ["Wedding", "Engagement", "Birthday"],
    city: "Delhi",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    startingPrice: 65000,
    rating: 4.5,
    isTopVendor: false,
    whatsappNumber: "919876543219",
    description:
      "Editorial pre-wedding shoots, drone coverage, and handcrafted wedding albums.",
  },
];

const seedVendors = async () => {
  const count = await Vendor.countDocuments();
  if (count == 0) {
    await Vendor.insertMany(sampleVendors);
    console.log(`Seeded ${sampleVendors.length} vendors successfully.`);
  } else {
    console.log("Products already exist in the database. Skipping...");
  }
};

export {seedVendors};
