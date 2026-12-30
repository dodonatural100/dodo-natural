"use server";

import { cookies } from "next/headers";
import {
  checkAdminPassword,
  createSessionToken,
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE_SECONDS,
} from "@/lib/auth";

export async function loginAdmin(password) {
  if (!checkAdminPassword(password)) {
    return { success: false, error: "Incorrect password, please try again." };
  }

  const token = createSessionToken();
  const store = await cookies();
  store.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });

  return { success: true };
}

export async function logoutAdmin() {
  const store = await cookies();
  store.delete(SESSION_COOKIE_NAME);
  return { success: true };
}
