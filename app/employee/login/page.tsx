import { redirect } from "next/navigation";
import LoginForm from "@/components/LoginForm";
import { getSession } from "@/services/auth.service";

export default async function EmployeeLoginPage() {
  const employee = await getSession();
  if (employee) {
    redirect("/employee/dashboard");
  }
  return <LoginForm />;
}
