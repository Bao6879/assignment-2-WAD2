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
    if (filters[key] !== null && filters[key] !== undefined) {
      query += `${key}=${encodeURIComponent(filters[key])}&`;
    }
  }
  return query.slice(0, -1);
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

export async function createUniverse(fields) {
  return request("POST", "/universes", fields);
}

export async function updateUniverse(id, fields) {
  return request("PUT", "/universes/" + id, fields);
}

export async function deleteUniverse(id) {
  return request("DELETE", "/universes/" + id);
}

export async function createGalaxy(fields) {
  return request("POST", "/galaxies", fields);
}

export async function updateGalaxy(id, fields) {
  return request("PUT", "/galaxies/" + id, fields);
}

export async function deleteGalaxy(id) {
  return request("DELETE", "/galaxies/" + id);
}

export async function createStarSystem(fields) {
  return request("POST", "/starSystems", fields);
}

export async function updateStarSystem(id, fields) {
  return request("PUT", "/starSystems/" + id, fields);
}

export async function deleteStarSystem(id) {
  return request("DELETE", "/starSystems/" + id);
}

export async function createCelestialObject(fields) {
  return request("POST", "/celestialObjects", fields);
}

export async function updateCelestialObject(id, fields) {
  return request("PUT", "/celestialObjects/" + id, fields);
}

export async function deleteCelestialObject(id) {
  return request("DELETE", "/celestialObjects/" + id);
}

export async function getWatchlist() {
  return request("GET", "/universes/list");
}

export async function addToWatchlist(universeId) {
  return request("POST", "/universes/list/", { universeId });
}

export async function setNotify(universeId, notify) {
  return request("PUT", "/universes/list/" + universeId, { notify });
}

export async function removeFromWatchlist(universeId) {
  return request("DELETE", "/universes/list/" + universeId);
}

export async function updateMe(fields) {
  return request("PUT", "/gods/me", fields);
}

export async function getMyStats() {
  return request("GET", "/gods/me/stats");
}

export async function redeemCode(secretCode) {
  return request("POST", "/gods/me/redeem", { secretCode });
}

export async function getComments(targetKind, targetId) {
  return request("GET", "/comments" + toQuery({ targetKind, targetId }));
}

export async function addComment(fields) {
  return request("POST", "/comments", fields);
}

export async function likeComment(id) {
  return request("PUT", "/comments/" + id + "/like");
}

export async function dislikeComment(id) {
  return request("PUT", "/comments/" + id + "/dislike");
}
