const API_URL = process.env.REACT_APP_API_URL;

export const login = async (data) => {
  const res = await fetch(${API_URL}/login, {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(data)
  });
  return res.json();
};

export const register = async (data) => {
  const res = await fetch(${API_URL}/register, {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(data)
  });
  return res.json();
};

export const getCourses = async (token) => {
  const res = await fetch(${API_URL}/courses, {
    headers:{Authorization:Bearer }
  });
  return res.json();
};
