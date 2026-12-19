"use client";

export default function PageError() {
  return (
    <>
      <p role="alert">Unable to load data.</p>
      <button onClick={() => window.location.reload()}>Retry</button>
    </>
  );
}
