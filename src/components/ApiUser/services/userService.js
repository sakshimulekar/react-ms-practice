const BASE_URL = "https://dummyjson.com/users";

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }
  const data = await response.json();
  console.log("API Response:", data);
  return data;
}

export const userService = {
  getUsers(page, limit, signal) {
    return request(`${BASE_URL}?page=${page}&limit=${limit}`, { signal });
  },

  createUser(user) {
    return request(`${BASE_URL}/add`, {
      method: "POST",
      body: JSON.stringify(user),
    });
  },

  updateUser(id, user) {
    return request(`${BASE_URL}/${id}`, {
      method: "PUT",
      body: JSON.stringify(user),
    });
  },

  deleteUser(id) {
    return request(`${BASE_URL}/${id}`, {
      method: "DELETE",
    });
  },
};
