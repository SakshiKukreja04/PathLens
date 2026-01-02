import { auth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, googleProvider } from './firebase';

// Store token securely
function storeToken(token) {
  localStorage.setItem('firebase_id_token', token);
}

// Get token from localStorage
export function getToken() {
  return localStorage.getItem('firebase_id_token');
}

// Email/Password Signup
export async function signup(email, password, navigate) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const token = await userCredential.user.getIdToken();
  storeToken(token);
  navigate('/input');
}

// Email/Password Login
export async function login(email, password, navigate) {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const token = await userCredential.user.getIdToken();
  storeToken(token);
  navigate('/input');
}

// Google OAuth Login
export async function loginWithGoogle(navigate) {
  const result = await signInWithPopup(auth, googleProvider);
  const token = await result.user.getIdToken();
  storeToken(token);
  navigate('/input');
}

// Send token to backend
export async function fetchProtected(url) {
  const token = getToken();
  const res = await fetch(url, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  return res.json();
}
