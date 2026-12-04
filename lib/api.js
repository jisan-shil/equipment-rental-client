const API = process.env.NEXT_PUBLIC_API_URL;

let cached = { token: null, exp: 0 };

export function clearToken() {
  cached = { token: null, exp: 0 };
}

async function getToken() {
  if (cached.token && Date.now() < cached.exp) return cached.token;
  const { authClient } = await import("./auth-client");
  const { data } = await authClient.token();
  if (!data?.token) return null;
  cached = { token: data.token, exp: Date.now() + 5 * 60 * 1000 };
  return data.token;
}

// api("/equipment") for public, api("/users/me") for private (token added)
export async function api(path, { method = "GET", body, auth = true } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const token = await getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(`${API}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}