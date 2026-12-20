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

function toQuery(filters) {
  let query = "?";
  for (const key in filters) {
    if (
      filters.hasOwnProperty(key) &&
      filters[key] !== null &&
      filters[key] !== undefined
    ) {
      query += `${key}=${filters[key]}&`;
    }
  }
  return encodeURIComponent(query.slice(0, -1));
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

export async function getUniverses(filters) {
  return request("GET", "/universes" + toQuery(filters));
}

export async function getUniverse(id) {
  return request("GET", `/universes/${id}`);
}

export async function getGalaxies(filters) {
  return request("GET", "/galaxies" + toQuery(filters));
}

export async function getGalaxy(id) {
  return request("GET", `/galaxies/${id}`);
}

export async function getStarSystems(filters) {
  return request("GET", "/starSystems" + toQuery(filters));
}

export async function getStarSystem(id) {
  return request("GET", `/starSystems/${id}`);
}

export async function getCelestialObjects(filters) {
  return request("GET", "/celestialObjects" + toQuery(filters));
}

export async function getCivilizations(filters) {
  return request("GET", "/civilizations" + toQuery(filters));
}

export async function getCivilization(id) {
  return request("GET", `/civilizations/${id}`);
}

export async function getEvents(filters) {
  return request("GET", "/events" + toQuery(filters));
}

export async function getEvent(id) {
  return request("GET", `/events/${id}`);
}

export async function getGods(filters) {
  return request("GET", "/gods" + toQuery(filters));
}

export async function getGod(id) {
  return request("GET", `/gods/${id}`);
}
