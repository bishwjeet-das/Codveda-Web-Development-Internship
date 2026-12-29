const TOKEN_KEY = "taskflow_jwt_token";
const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const REQUEST_TIMEOUT_MS = 10000;

export function getStoredToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || "";
  } catch {
    return "";
  }
}

export function setStoredToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Ignore storage errors in restricted environments
  }
}

async function request(path, options = {}) {
  const token = getStoredToken();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
      signal: controller.signal,
    });

    const contentType = res.headers.get("content-type") || "";
    const payload = contentType.includes("application/json")
      ? await res.json()
      : null;

    if (!res.ok) {
      const error = new Error(payload?.message || `Request failed (${res.status})`);
      error.status = res.status;
      throw error;
    }

    return payload;
  } catch (err) {
    if (err.name === "AbortError") {
      throw new Error("Server request timed out. Ensure the backend API is running.");
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

export const authApi = {
  register: (data) =>
    request("/api/auth/register", { method: "POST", body: JSON.stringify(data) }),
  login: (data) =>
    request("/api/auth/login", { method: "POST", body: JSON.stringify(data) }),
  me: () => request("/api/auth/me"),
};

export const taskApi = {
  list: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value && value !== "all") qs.set(key, value);
    });
    const suffix = qs.toString() ? `?${qs.toString()}` : "";
    return request(`/api/tasks${suffix}`);
  },
  stats: () => request("/api/tasks/stats"),
  create: (data) =>
    request("/api/tasks", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) =>
    request(`/api/tasks/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  cycleStatus: (id, status) =>
    request(`/api/tasks/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify(status ? { status } : {}),
    }),
  remove: (id) => request(`/api/tasks/${id}`, { method: "DELETE" }),
};
