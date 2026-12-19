import { connection } from "next/server";

export default async function ServerDate() {
  await connection();
  const currentDate = new Date().toLocaleDateString();

  return (
    <>
      <h2>Server Date</h2>
      <p>{currentDate}</p>
    </>
  );
}
