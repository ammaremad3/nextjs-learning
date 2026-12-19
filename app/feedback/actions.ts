"use server";
export async function submitFeedback(previous: string, data: FormData) {
  const name = data.get("name");
  const message = data.get("message");
  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof message !== "string" ||
    !message.trim()
  )
    return "Please enter your name and message.";
  return "Thank you for your feedback.";
}
