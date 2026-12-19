import { redirect } from "next/navigation";
import { getSession } from "@/services/auth.service";
import { logout } from "@/app/employee/actions";

export default async function EmployeeDashboardPage() {
  const employee = await getSession();
  if (!employee) {
    redirect("/employee/login");
  }

  return (
    <section>
      <h1>Employee Dashboard</h1>
      <p>Welcome back, {employee.name}!</p>
      <form action={logout}>
        <button type="submit">Logout</button>
      </form>
      <p>
        <span>ID:</span> {employee.id}
      </p>
      <p>
        <span>Name:</span> {employee.name}
      </p>
      <p>
        <span>Email:</span> {employee.email}
      </p>
      <p>
        <span>Role:</span> {employee.role}
      </p>
    </section>
  );
}
