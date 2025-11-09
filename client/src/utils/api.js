const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function fetchAPI(endpoint) {
  try {
    const res = await fetch(`${BASE_URL}${endpoint}`);
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || `API error: ${res.status}`);
    }
    return await res.json();
  } catch (err) {
    console.error("API Fetch Error:", err);
    throw err;
  }
}
