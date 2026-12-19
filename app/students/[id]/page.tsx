import { notFound } from "next/navigation";
import { students } from "@/services/students.service";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function StudentDetailsPage({ params }: Props) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id)) notFound();
  const student = students.find((student) => student.id === Number(id));
  if (!student) {
    notFound();
  }

  return (
    <section>
      <h1>{student.name}</h1>
      <p>ID: {student.id}</p>
      <p>Department: {student.department}</p>
    </section>
  );
}
