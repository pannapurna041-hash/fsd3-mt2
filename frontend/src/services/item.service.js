const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data;
}

export async function createItem(payload) {
  const response = await fetch(`${API_BASE}/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function getItems({ search = "", reportType = "", category = "" } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.set("search", search.trim());
  if (reportType) params.set("reportType", reportType);
  if (category) params.set("category", category);

  const query = params.toString();
  const url = query ? `${API_BASE}/items?${query}` : `${API_BASE}/items`;
  const response = await fetch(url);
  return handleResponse(response);
}

export async function getItemById(id) {
  const response = await fetch(`${API_BASE}/items/${id}`);
  return handleResponse(response);
}

export async function updateItem(id, payload) {
  const response = await fetch(`${API_BASE}/items/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function deleteItem(id) {
  const response = await fetch(`${API_BASE}/items/${id}`, {
    method: "DELETE",
  });
  return handleResponse(response);
}
