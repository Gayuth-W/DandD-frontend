const API_URL = "http://localhost:8000";

export async function fetchUsers(token) {
  const res = await fetch(`${API_URL}/users`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to fetch users");
  }

  return res.json();
}