const API_URL = "http://localhost:3001/api/chat";

export async function sendMessage(messages) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ messages }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "BADDIE couldn't respond.");
  }

  return data.reply;
}