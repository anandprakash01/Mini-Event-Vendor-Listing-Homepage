import Vendor from "./vendor.model.js";
import {AppError} from "../../utils/AppError.js";

// Get all vendors with search & banner filters
export const getVendors = async (req, res, next) => {
  const {search, event, category, city, topOnly} = req.query;

  const filter = {};

  if (search && search.trim()) {
    filter.name = {$regex: search.trim(), $options: "i"};
  }

  // Banner filter: Event
  if (event && event.trim()) {
    filter.eventTypes = {$regex: `^${event.trim()}$`, $options: "i"};
  }

  // Banner filter: Vendor Category
  if (category && category.trim()) {
    filter.category = {$regex: `^${category.trim()}$`, $options: "i"};
  }

  // Banner filter: City
  if (city && city.trim()) {
    filter.city = {$regex: `^${city.trim()}$`, $options: "i"};
  }

  // Optional filter for top vendors horizontal slider
  if (topOnly === "true") {
    filter.isTopVendor = true;
  }

  const vendors = await Vendor.find(filter).sort({isTopVendor: -1, rating: -1});
  const totalVendors = await Vendor.countDocuments();

  res.status(200).json({
    success: true,
    totalVendors,
    count: vendors.length,
    data: vendors,
  });
};

// Get single vendor by ID
export const getVendorById = async (req, res, next) => {
  const vendor = await Vendor.findById(req.params.id);

  if (!vendor) {
    return next(new AppError("Vendor not found", 404));
  }

  res.status(200).json({
    success: true,
    data: vendor,
  });
};

// Get distinct filter options for banner dropdowns
export const getFilterOptions = async (req, res, next) => {
  const [cities, categories, events] = await Promise.all([
    Vendor.distinct("city"),
    Vendor.distinct("category"),
    Vendor.distinct("eventTypes"),
  ]);

  res.status(200).json({
    success: true,
    data: {
      cities: cities.sort(),
      categories: categories.sort(),
      events: events.sort(),
    },
  });
};
