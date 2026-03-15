/**
 * AuthService - Handles user authentication
 * Uses localStorage for session persistence and JSON-Server for user storage
 */

import { get, post } from './httpClient.js';

const SESSION_KEY = 'wce_user';

export async function register(userData) {
  // Check if email already exists
  const users = await get(`/users?email=${userData.email}`);
  if (users.length > 0) {
    throw new Error('E-postadressen är redan registrerad.');
  }

  const newUser = { ...userData, role: 'student' };
  return post('/users', newUser);
}

export async function login(email, password) {
  const users = await get(`/users?email=${email}&password=${password}`);
  if (users.length === 0) {
    throw new Error('Felaktig e-post eller lösenord.');
  }
  const user = users[0];
  saveSession(user);
  return user;
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export function getSession() {
  const data = localStorage.getItem(SESSION_KEY);
  return data ? JSON.parse(data) : null;
}

export function isLoggedIn() {
  return getSession() !== null;
}

function saveSession(user) {
  // Don't store password in session
  const sessionData = {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
    role: user.role,
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
}
