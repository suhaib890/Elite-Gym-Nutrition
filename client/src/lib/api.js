const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Request failed" }));
    throw new Error(error.message || "Request failed");
  }

  return response.json();
}

export function getProducts(goal) {
  const query = goal ? `?goal=${goal}` : "";
  return request(`/products${query}`);
}

export function getUserPlan(userId = "guest-user") {
  return request(`/users/${userId}`);
}

export function addToPlan(productId, userId = "guest-user") {
  return request(`/users/${userId}/plan`, {
    method: "POST",
    body: JSON.stringify({ productId })
  });
}
