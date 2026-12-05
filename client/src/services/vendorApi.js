const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
const API_BASE_URL = BASE_URL + "/api";

export const fetchVendors = async (params = {}) => {
  const query = new URLSearchParams();

  if (params.search) query.append("search", params.search);
  if (params.event) query.append("event", params.event);
  if (params.category) query.append("category", params.category);
  if (params.city) query.append("city", params.city);
  if (params.topOnly) query.append("topOnly", "true");

  const queryString = query.toString();
  const url = `${API_BASE_URL}/vendors${queryString ? `?${queryString}` : ""}`;

  const response = await fetch(url);
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch vendors");
  }

  return result; // { success: true, totalVendors, count, data }
};

export const fetchFilterOptions = async () => {
  const response = await fetch(`${API_BASE_URL}/vendors/filters`);
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch filter options");
  }

  return result.data; // { cities, categories, events }
};
