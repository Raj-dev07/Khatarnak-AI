// ⚠️ PASTE YOUR API KEY HERE
const API_KEY = "AIzaSyC1NYX5CbIw1v-FcyHjSFBeokjH5FJIUxg";
const API_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

const messagesDiv = document.getElementById("messages");
const inputField = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

function appendMessage(text, sender) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message", sender === "user" ? "user-msg" : "bot-msg");

    const icon = document.createElement("i");
    icon.className = sender === "user" 
        ? "fa-solid fa-user" 
        : "fa-solid fa-robot";

    const span = document.createElement("span");
    span.textContent = text;

    msgDiv.appendChild(icon);
    msgDiv.appendChild(span);

    messagesDiv.appendChild(msgDiv);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

async function sendMessage() {
    const text = inputField.value.trim();
    if (!text) return;

    appendMessage(text, "user");
    inputField.value = "";

    const loading = document.createElement("div");
    loading.classList.add("message", "bot-msg");
    loading.innerHTML = `<i class="fa-solid fa-robot"></i> Typing...`;
    messagesDiv.appendChild(loading);

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: text }] }]
            })
        });

        const data = await response.json();
        messagesDiv.removeChild(loading);

        if (data.error) {
            appendMessage("API Error: " + data.error.message, "bot");
            return;
        }

        const botReply = data.candidates[0].content.parts[0].text;
        appendMessage(botReply, "bot");

    } catch (error) {
        messagesDiv.removeChild(loading);
        appendMessage("Network error occurred.", "bot");
    }
}

sendBtn.addEventListener("click", sendMessage);
inputField.addEventListener("keypress", e => {
    if (e.key === "Enter") sendMessage();
});