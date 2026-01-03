// API Configuration
export const API_BASE_URL = 'http://localhost:8080/api'; // Update with your backend URL

export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: `${API_BASE_URL}/auth/login`,
    LOGOUT: `${API_BASE_URL}/auth/logout`,
  },

  // Films
  FILMS: {
    GET_ALL: `${API_BASE_URL}/films`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/films/${id}`,
    CREATE: `${API_BASE_URL}/films`,
    UPDATE: (id: number) => `${API_BASE_URL}/films/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/films/${id}`,
    SEARCH: `${API_BASE_URL}/films/search`,
  },

  // Categories
  CATEGORIES: {
    GET_ALL: `${API_BASE_URL}/categories`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/categories/${id}`,
    CREATE: `${API_BASE_URL}/categories`,
    UPDATE: (id: number) => `${API_BASE_URL}/categories/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/categories/${id}`,
  },

  // Actors
  ACTORS: {
    GET_ALL: `${API_BASE_URL}/actors`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/actors/${id}`,
    CREATE: `${API_BASE_URL}/actors`,
    UPDATE: (id: number) => `${API_BASE_URL}/actors/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/actors/${id}`,
  },

  // Languages
  LANGUAGES: {
    GET_ALL: `${API_BASE_URL}/languages`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/languages/${id}`,
    CREATE: `${API_BASE_URL}/languages`,
    UPDATE: (id: number) => `${API_BASE_URL}/languages/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/languages/${id}`,
  },

  // Rentals
  RENTALS: {
    GET_ALL: `${API_BASE_URL}/rentals`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/rentals/${id}`,
    CREATE: `${API_BASE_URL}/rentals`,
    UPDATE: (id: number) => `${API_BASE_URL}/rentals/${id}`,
    RETURN: (id: number) => `${API_BASE_URL}/rentals/${id}/return`,
    BY_CUSTOMER: (customerId: number) => `${API_BASE_URL}/rentals/customer/${customerId}`,
  },

  // Payments
  PAYMENTS: {
    GET_ALL: `${API_BASE_URL}/payments`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/payments/${id}`,
    CREATE: `${API_BASE_URL}/payments`,
    BY_CUSTOMER: (customerId: number) => `${API_BASE_URL}/payments/customer/${customerId}`,
  },

  // Customers
  CUSTOMERS: {
    GET_ALL: `${API_BASE_URL}/customers`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/customers/${id}`,
    CREATE: `${API_BASE_URL}/customers`,
    UPDATE: (id: number) => `${API_BASE_URL}/customers/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/customers/${id}`,
  },

  // Staff
  STAFF: {
    GET_ALL: `${API_BASE_URL}/staff`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/staff/${id}`,
    CREATE: `${API_BASE_URL}/staff`,
    UPDATE: (id: number) => `${API_BASE_URL}/staff/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/staff/${id}`,
  },

  // Stores
  STORES: {
    GET_ALL: `${API_BASE_URL}/stores`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/stores/${id}`,
    CREATE: `${API_BASE_URL}/stores`,
    UPDATE: (id: number) => `${API_BASE_URL}/stores/${id}`,
    DELETE: (id: number) => `${API_BASE_URL}/stores/${id}`,
  },

  // Inventory
  INVENTORY: {
    GET_ALL: `${API_BASE_URL}/inventory`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/inventory/${id}`,
    BY_STORE: (storeId: number) => `${API_BASE_URL}/inventory/store/${storeId}`,
  },

  // Countries, Cities, Addresses
  COUNTRIES: {
    GET_ALL: `${API_BASE_URL}/countries`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/countries/${id}`,
  },
  CITIES: {
    GET_ALL: `${API_BASE_URL}/cities`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/cities/${id}`,
    BY_COUNTRY: (countryId: number) => `${API_BASE_URL}/cities/country/${countryId}`,
  },
  ADDRESSES: {
    GET_ALL: `${API_BASE_URL}/addresses`,
    GET_BY_ID: (id: number) => `${API_BASE_URL}/addresses/${id}`,
  },
};
