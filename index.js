document.getElementById("sendBtn").addEventListener("click", sendMessage);

async function sendMessage() {
  const input = document.getElementById("userInput");
  const preset = document.getElementById("botStylePreset").value;
  const custom = document.getElementById("botStyleCustom").value.trim();
  const chat = document.getElementById("chat");

  const message = input.value.trim();
  if (!message) return;

  chat.innerHTML += `<div class="user">You: ${message}</div>`;
  input.value = "";

  try {
    const response = await fetch("http://localhost:5000/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: message,
        preset: preset,
        custom: custom
      })
    });

    const data = await response.json();
    const botReply = data?.choices?.[0]?.message?.content || "No response";

    chat.innerHTML += `<div class="bot">Bot: ${botReply}</div>`;
    chat.scrollTop = chat.scrollHeight;

  } catch (err) {
    console.error(err);
    chat.innerHTML += `<div class="bot">Bot: Server error.</div>`;
  }
}