// src/api/auth.js
import axios from './axios';

// Login
export async function login(email, password) {
  const res = await axios.post('/login', { email, password });
  localStorage.setItem('token', res.data.token); // Guarda el token
  return res.data;
}

// Logout
export async function logout() {
  await axios.post('/logout');
  localStorage.removeItem('token'); // Elimina token
}

// Usuario autenticado
export async function getUser() {
  const res = await axios.get('/user');
  return res.data;
}
