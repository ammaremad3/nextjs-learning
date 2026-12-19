"use client";
import { useState } from "react";

export default function ClickCounter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h2>Click Counter</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
    </>
  );
}
