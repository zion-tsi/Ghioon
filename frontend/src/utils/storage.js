export const saveUser = (user) => {
  localStorage.setItem("user", JSON.stringify(user));
  if (user?.token) localStorage.setItem("token", user.token);
};

export const loadUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
};

export const clearUser = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("token");
};
