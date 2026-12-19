// Backend origin. Override with VITE_API_ORIGIN in a .env file (see .env.example).
export const API_ORIGIN = (import.meta.env.VITE_API_ORIGIN || "https://ventrixcarros-backend.onrender.com").replace(/\/+$/, "");

// Recruiter app where companies post jobs and review applicants.
export const HIRE_APP_URL = (import.meta.env.VITE_HIRE_APP_URL || "https://ventrix-hire.vercel.app").replace(/\/+$/, "");
