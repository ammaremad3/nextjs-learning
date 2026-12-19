"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  authenticate,
  createSession,
  deleteSession,
  SESSION_COOKIE_NAME,
} from "@/services/auth.service";

export interface LoginState {
  error: string;
}

export async function login(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  if (!email.trim() || !password) {
    return { error: "Please enter both email and password." };
  }

  const credentialsAreValid = authenticate(email, password);

  if (!credentialsAreValid) {
    return { error: "Invalid email or password." };
  }

  const sessionToken = createSession();
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE_NAME, sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60,
    path: "/",
  });

  redirect("/employee/dashboard");
}

export async function logout(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  deleteSession(token);
  cookieStore.delete(SESSION_COOKIE_NAME);

  redirect("/employee/login");
}
