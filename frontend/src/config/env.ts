const fallbackApiBaseUrl = "http://localhost:5000/api";
const apiBaseUrl = import.meta.env.VITE_API_URL ?? fallbackApiBaseUrl;

if (!import.meta.env.VITE_API_URL && import.meta.env.DEV) {
  console.warn(`VITE_API_URL is not set. Using fallback: ${fallbackApiBaseUrl}`);
}

export const env = {
  apiBaseUrl,
};
