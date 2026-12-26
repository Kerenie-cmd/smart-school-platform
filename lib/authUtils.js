// Account validation and password hashing helpers.
// Passwords are hashed with SHA-256 through the browser Web Crypto API so
// plaintext passwords are never stored. For a live deployment with shared
// devices, move authentication and role checks to a secure server.

export async function hashPassword(password) {
  if (typeof window === "undefined" || !window.crypto?.subtle) {
    throw new Error("Secure password hashing is not available in this browser.");
  }
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await window.crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validateName(name) {
  return name.trim().length >= 2;
}

export function validatePassword(password) {
  return password.length >= 6;
}
