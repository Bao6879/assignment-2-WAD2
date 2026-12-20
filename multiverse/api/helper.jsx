async function request(method, path, body) {
  const headers = { "Content-Type": "application/json" };
  const token = localStorage.getItem("token");
  const BASE = import.meta.env.VITE_API_URL;
  if (token) headers.Authorization = "Bearer " + token;
  const res = await fetch(BASE + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) {
    const error = new Error(data.msg || "Request failed");
    error.status = res.status;
    error.data = data;
    throw error;
  }
  return data;
}

export async function login(fields) {
  return request("POST", "/gods/login", fields);
}

export async function signup(fields) {
  return request("POST", "/gods/signup", fields);
}

export async function getMe() {
  return request("GET", "/gods/me");
}
