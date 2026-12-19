"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Student {
  id: number;
  name: string;
}

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [status, setStatus] = useState("Loading students...");
  useEffect(() => {
    async function loadStudents() {
      try {
        const response = await fetch("/api/students");
        if (!response.ok) throw new Error();
        setStudents(await response.json());
        setStatus("");
      } catch {
        setStatus("Could not load students.");
      }
    }
    loadStudents();
  }, []);

  return (
    <>
      <h1>Students</h1>
      {status && <p>{status}</p>}
      <ul>
        {students.map((student) => (
          <li key={student.id}>
            <Link href={"/students/" + student.id}>{student.name}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
