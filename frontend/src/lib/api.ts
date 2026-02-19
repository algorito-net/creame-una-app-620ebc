import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface Cat {
  id: number;
  name: string;
  breed: string | null;
  age_years: number | null;
  age_months: number | null;
  gender: "male" | "female" | "unknown";
  bio: string | null;
  photo_url: string | null;
  location: string | null;
  is_indoor: boolean;
  is_neutered: boolean;
  personality_tags: string[];
  owner_name: string;
  owner_email: string;
  created_at: string;
  updated_at: string;
}

export interface CatCreate {
  name: string;
  breed?: string | null;
  age_years?: number | null;
  age_months?: number | null;
  gender: "male" | "female" | "unknown";
  bio?: string | null;
  photo_url?: string | null;
  location?: string | null;
  is_indoor?: boolean;
  is_neutered?: boolean;
  personality_tags?: string[];
  owner_name: string;
  owner_email: string;
}

export interface SwipePayload {
  swiper_cat_id: number;
  target_cat_id: number;
  direction: "like" | "pass";
}

export interface SwipeResult {
  swipe_id: number;
  swiper_cat_id: number;
  target_cat_id: number;
  direction: "like" | "pass";
  is_match: boolean;
  matched_at: string | null;
  match_id: number | null;
}

export interface Match {
  match_id: number;
  matched_at: string;
  cat: Cat;
}

export interface PaginatedCats {
  items: Cat[];
  total: number;
  page: number;
  page_size: number;
  has_next: boolean;
}

// ---------------------------------------------------------------------------
// API functions
// ---------------------------------------------------------------------------

/**
 * Fetch a paginated list of cats available for swiping.
 * Optionally pass a `viewerCatId` to exclude already-swiped cats.
 */
export async function getCats(params?: {
  page?: number;
  page_size?: number;
  viewer_cat_id?: number;
  gender?: string;
  location?: string;
  is_indoor?: boolean;
}): Promise<Cat[]> {
  const response = await apiClient.get<Cat[]>("/cats", { params });
  return response.data;
}

/**
 * Create a new cat profile.
 */
export async function createCat(data: CatCreate): Promise<Cat> {
  const response = await apiClient.post<Cat>("/cats", data);
  return response.data;
}

/**
 * Record a swipe action (like or pass) between two cats.
 * Returns the swipe result, including whether a match was created.
 */
export async function swipeCat(payload: SwipePayload): Promise<SwipeResult> {
  const response = await apiClient.post<SwipeResult>("/swipes", payload);
  return response.data;
}

/**
 * Get all matches for a given cat profile.
 */
export async function getMatches(catId: number): Promise<Match[]> {
  const response = await apiClient.get<Match[]>(`/cats/${catId}/matches`);
  return response.data;
}

/**
 * Get a single cat by ID.
 */
export async function getCatById(catId: number): Promise<Cat> {
  const response = await apiClient.get<Cat>(`/cats/${catId}`);
  return response.data;
}

/**
 * Update an existing cat profile (partial update).
 */
export async function updateCat(
  catId: number,
  data: Partial<CatCreate>
): Promise<Cat> {
  const response = await apiClient.patch<Cat>(`/cats/${catId}`, data);
  return response.data;
}

/**
 * Delete a cat profile by ID.
 */
export async function deleteCat(catId: number): Promise<void> {
  await apiClient.delete(`/cats/${catId}`);
}

// ---------------------------------------------------------------------------
// Interceptors
// ---------------------------------------------------------------------------

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const message =
        error.response.data?.detail ||
        error.response.data?.message ||
        `Error ${error.response.status}: ${error.response.statusText}`;
      return Promise.reject(new Error(message));
    }
    if (error.request) {
      return Promise.reject(
        new Error(
          "No se pudo conectar con el servidor. Verifica tu conexión a internet."
        )
      );
    }
    return Promise.reject(error);
  }
);

export default apiClient;