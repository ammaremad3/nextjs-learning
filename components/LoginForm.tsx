"use client";
import { useActionState } from "react";
import { login, type LoginState } from "@/app/employee/actions";
const initialState: LoginState = {
  error: "",
};

export default function LoginForm() {
  const [state, formAction, isPending] = useActionState(login, initialState);

  return (
    <form action={formAction}>
      <h1>Employee Login</h1>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="username"
        required
        disabled={isPending}
        placeholder="employee@example.com"
      />
      <label htmlFor="password">Password</label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        disabled={isPending}
        placeholder="••••••"
      />
      {state.error && <p>{state.error}</p>}
      <button type="submit" disabled={isPending}>
        {isPending ? "Signing in..." : "Login"}
      </button>
    </form>
  );
}
