const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const request = async (endpoint, options = {}, token = null) => {
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Something went wrong.");
  }
  return data;
};

export const registerUser = (userData) =>
  request("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });
export const loginUser = (credentials) =>
  request("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
export const getCurrentUser = (token) =>
  request("/auth/me", {}, token);
export const logoutUser = (token) =>
  request("/auth/logout", {
    method: "POST",
  }, token);
export const getAssignments = (token) =>
  request("/assignments", {}, token);
export const createAssignment = (assignmentData, token) =>
  request("/assignments", {
    method: "POST",
    body: JSON.stringify(assignmentData),
  }, token);
export const updateAssignment = (id, assignmentData, token) =>
  request(`/assignments/${id}`, {
    method: "PUT",
    body: JSON.stringify(assignmentData),
  }, token);
export const deleteAssignment = (id, token) =>
  request(`/assignments/${id}`, {
    method: "DELETE",
  }, token);
export const updateUser = (userData, token) =>
  request("/auth/me", {
    method: "PUT",
    body: JSON.stringify(userData),
  }, token);
export const deleteUser = (token) =>
  request("/auth/me", {
    method: "DELETE",
  }, token);