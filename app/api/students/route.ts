import { students } from "@/services/students.service";
export function GET() {
  return Response.json(students.map(({ id, name }) => ({ id, name })));
}
