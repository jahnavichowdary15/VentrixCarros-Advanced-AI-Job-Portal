// Backend origin. Override with VITE_API_ORIGIN in a .env file (see .env.example).
export const API_ORIGIN = (import.meta.env.VITE_API_ORIGIN || "https://ventrixcarros-backend.onrender.com").replace(/\/+$/, "");
