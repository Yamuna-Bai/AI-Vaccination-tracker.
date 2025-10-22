// Toggle chatbot window
document.getElementById("chatbot-button").onclick = () => {
  const win = document.getElementById("chatbot-window");
  win.style.display = win.style.display === "none" ? "flex" : "none";
};

// Send message
document.getElementById("chatbot-input").addEventListener("keypress", async (e) => {
  if (e.key === "Enter") {
    const msg = e.target.value.trim();
    if (!msg) return;
    e.target.value = "";

    const messages = document.getElementById("chatbot-messages");
    messages.innerHTML += `<div class="user-msg">${msg}</div>`;

    try {
      // Call backend AI API
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: msg })
      });
      const data = await response.json();

      messages.innerHTML += `<div class="bot-msg">${data.answer}</div>`;
    } catch (err) {
      messages.innerHTML += `<div class="bot-msg">⚠️ Sorry, I couldn’t connect right now.</div>`;
    }
  }
});