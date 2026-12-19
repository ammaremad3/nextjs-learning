import { connection } from "next/server";

export default async function DynamicRenderingPage() {
  await connection();
  const currentTime = new Date().toISOString();

  return (
    <section>
      <h1>Dynamic Server Time</h1>
      <p>{currentTime}</p>
    </section>
  );
}
