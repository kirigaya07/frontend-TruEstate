import axios from "axios";

// Use environment variable for API URL, or default to Render backend URL
const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD 
    ? "https://truestate-backend.onrender.com/api" 
    : "http://localhost:5000/api");

const salesApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Build query string from filters object
 */
function buildQueryString(params) {
  const queryParams = new URLSearchParams();

  // Search
  if (params.search) {
    queryParams.append("search", params.search);
  }

  // Filters
  if (params.filters) {
    const { filters } = params;

    if (filters.region && filters.region.length > 0) {
      filters.region.forEach((region) => queryParams.append("region", region));
    }

    if (filters.gender && filters.gender.length > 0) {
      filters.gender.forEach((gender) => queryParams.append("gender", gender));
    }

    if (filters.ageMin !== undefined && filters.ageMin !== "") {
      queryParams.append("ageMin", filters.ageMin);
    }

    if (filters.ageMax !== undefined && filters.ageMax !== "") {
      queryParams.append("ageMax", filters.ageMax);
    }

    if (filters.category && filters.category.length > 0) {
      filters.category.forEach((cat) => queryParams.append("category", cat));
    }

    if (filters.tags && filters.tags.length > 0) {
      filters.tags.forEach((tag) => queryParams.append("tags", tag));
    }

    if (filters.paymentMethod && filters.paymentMethod.length > 0) {
      filters.paymentMethod.forEach((method) =>
        queryParams.append("paymentMethod", method)
      );
    }

    if (filters.dateStart) {
      queryParams.append("dateStart", filters.dateStart);
    }

    if (filters.dateEnd) {
      queryParams.append("dateEnd", filters.dateEnd);
    }
  }

  // Sort
  if (params.sort) {
    queryParams.append("sort", params.sort);
  }

  // Pagination
  if (params.page) {
    queryParams.append("page", params.page);
  }

  if (params.limit) {
    queryParams.append("limit", params.limit);
  }

  return queryParams.toString();
}

/**
 * Get sales data with filters, search, sorting, and pagination
 */
export async function getSales(params = {}) {
  try {
    const queryString = buildQueryString(params);
    const response = await salesApi.get(`/sales?${queryString}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching sales:", error);
    throw error;
  }
}

/**
 * Get filter options (regions, genders, categories, etc.)
 */
export async function getFilterOptions() {
  try {
    const response = await salesApi.get("/sales/filter-options");
    return response.data;
  } catch (error) {
    console.error("Error fetching filter options:", error);
    throw error;
  }
}

/**
 * Get aggregated statistics (total units, total amount, total discount)
 * Respects all active filters and search
 */
export async function getSalesStats(params = {}) {
  try {
    const queryString = buildQueryString(params);
    const response = await salesApi.get(`/sales/stats?${queryString}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching sales stats:", error);
    throw error;
  }
}
