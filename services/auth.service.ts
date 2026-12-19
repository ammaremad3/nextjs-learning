import "server-only";
import { io } from "next/cache";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "employee_session";

export interface Employee {
  id: number;
  email: string;
  name: string;
  role: "employee" | "admin";
}

const employee: Employee = {
  id: 1,
  email: "employee@example.com",
  name: "Ahmad",
  role: "employee",
};
const sessions = new Map<string, number>();

export function authenticate(email: string, password: string): boolean {
  return (
    email.trim().toLowerCase() === employee.email &&
    password.length > 0 &&
    password === process.env.EMPLOYEE_PASSWORD
  );
}

export function createSession(): string {
  const token = crypto.randomUUID();
  sessions.set(token, Date.now() + 3600000);
  return token;
}

export async function getSession(): Promise<Employee | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  await io();
  if ((sessions.get(token) ?? 0) <= Date.now()) {
    sessions.delete(token);
    return null;
  }
  return employee;
}

export function deleteSession(token?: string): void {
  if (token) sessions.delete(token);
}
