const API_URL = "http://localhost:5000/api";
export function getToken() {
  return sessionStorage.getItem("taskflow_token");
}
export function saveToken(token) {
  sessionStorage.setItem("taskflow_token", token);
}
export function clearToken() {
  sessionStorage.removeItem("taskflow_token");
}

export async function api(path, options = {}) {
  const headers = { ...(options.body ? { "Content-Type": "application/json" } : {}), ...options.headers };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, { ...options, headers });
  } catch {
    throw new Error("Cannot reach the server. Check that the backend is running.");
  }
  if (response.status === 204) return null;
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || `Request failed (${response.status}).`);
  return data;
}
