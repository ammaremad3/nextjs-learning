import { Suspense } from "react";
import ServerDate from "@/components/ServerDate";
import ClickCounter from "@/components/ClickCounter";

export default function ServerClientPage() {
  return (
    <>
      <h1>Server & Client Components</h1>
      <Suspense fallback={<p>Loading date...</p>}>
        <ServerDate />
      </Suspense>
      <ClickCounter />
    </>
  );
}
