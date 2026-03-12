"use client";

export const ADMIN_CREDENTIALS = {
  mobile: "9876543210",
  password: "admin123",
};

export function loginAdmin(mobile: string, password: string): boolean {
  if (
    mobile === ADMIN_CREDENTIALS.mobile &&
    password === ADMIN_CREDENTIALS.password
  ) {
    sessionStorage.setItem("mj-admin-auth", "true");
    return true;
  }
  return false;
}

export function logoutAdmin(): void {
  sessionStorage.removeItem("mj-admin-auth");
}

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem("mj-admin-auth") === "true";
}
