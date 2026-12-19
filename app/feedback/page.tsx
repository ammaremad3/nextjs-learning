"use client";
import { useActionState } from "react";
import { submitFeedback } from "@/app/feedback/actions";

export default function FeedbackPage() {
  const [result, action, pending] = useActionState(submitFeedback, "");

  return (
    <form action={action}>
      <h1>Feedback</h1>
      <label>
        Name
        <input name="name" required />
      </label>
      <label>
        Message
        <textarea name="message" required />
      </label>
      <button disabled={pending}>
        {pending ? "Sending..." : "Send feedback"}
      </button>
      <p role="status">{result}</p>
    </form>
  );
}
