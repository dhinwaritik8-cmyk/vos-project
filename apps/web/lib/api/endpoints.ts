const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3005/api";

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    LOGOUT: "/auth/logout",
    REFRESH: "/auth/refresh",
    ME: "/auth/me",
  },

  SETTINGS: {
    GET: "/settings",
    UPDATE: "/settings",
    PUBLIC: "/settings/public",
  },

  DASHBOARD: {
    STATS: "/dashboard",
  },

  USERS: {
    LIST: "/users",
    CREATE: "/users",
    UPDATE: (id: string) => `/users/${id}`,
    DELETE: (id: string) => `/users/${id}`,
  },

  PROPERTIES: {
    LIST: "/properties",
    CREATE: "/properties",
    DETAILS: (id: string) => `/properties/${id}`,
  },

  PROJECTS: {
    LIST: "/projects",
    CREATE: "/projects",
    DETAILS: (id: string) => `/projects/${id}`,
  },

  LEADS: {
    LIST: "/leads",
    CREATE: "/leads",
  },

  MEDIA: {
    UPLOAD: "/media/upload",
  },
};

export { API_BASE };