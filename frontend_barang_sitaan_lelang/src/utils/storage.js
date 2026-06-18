export const getStoredToken = () => localStorage.getItem('auth_token');

export const setStoredToken = (token) => {
  if (token) {
    localStorage.setItem('auth_token', token);
  }
};

export const removeStoredToken = () => {
  localStorage.removeItem('auth_token');
};

export const getStoredUser = () => {
  try {
    const raw = localStorage.getItem('auth_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const setStoredUser = (user) => {
  if (user) {
    localStorage.setItem('auth_user', JSON.stringify(user));
  }
};

export const removeStoredUser = () => {
  localStorage.removeItem('auth_user');
};
