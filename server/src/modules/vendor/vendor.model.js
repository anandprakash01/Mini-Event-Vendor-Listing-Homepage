import mongoose from "mongoose";

const vendorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Vendor name is required"],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Vendor category is required"],
      enum: [
        "Wedding Venues",
        "Wedding Caterers",
        "Bridal Makeup Artist",
        "Wedding Photographer",
        "Planning & Decoration",
        "Bridal Mehendi",
        "DJ & Entertainment",
      ],
    },
    eventTypes: {
      type: [String],
      required: [true, "At least one event type is required"],
      enum: ["Wedding", "Engagement", "Reception", "Sangeet", "Corporate", "Birthday"],
    },
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
    },
    image: {
      type: String,
      required: [true, "Vendor image URL is required"],
    },
    startingPrice: {
      type: Number,
      default: 0, // Price in INR
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 4.5,
    },
    isTopVendor: {
      type: Boolean,
      default: false,
    },
    whatsappNumber: {
      type: String,
      default: "919876543210", // Format: country code + number without '+'
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

const Vendor = mongoose.model("Vendor", vendorSchema);

export default Vendor;
