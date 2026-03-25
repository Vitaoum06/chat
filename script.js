const chatBox = document.getElementById("chat-box");
const typing = document.getElementById("typing");

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.className = "message " + sender;
  msg.innerText = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
  const input = document.getElementById("message");
  const text = input.value.trim();

  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  typing.style.display = "block";

  try {
    const response = await fetch("http://127.0.0.1:5500/frontend/index.html", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: text })
    });

    if (!response.ok) {
      throw new Error("Erro na API");
    }

    const data = await response.json();

    typing.style.display = "none";
    addMessage(data.reply || "Sem resposta", "bot");

  } catch (error) {
    typing.style.display = "none";
    addMessage("Erro ao conectar com o servidor.", "bot");
    console.error("ERRO:", error);
  }
}