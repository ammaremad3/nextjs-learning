import type { User } from "@/types/user";

export default async function UsersPage() {
  const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/users", {
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Failed to fetch users");
  const users: User[] = await response.json();

  return (
    <>
      <h1>Users</h1>
      {users.map((user) => (
        <article key={user.id}>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
          <p>{user.address.city}</p>
        </article>
      ))}
    </>
  );
}
