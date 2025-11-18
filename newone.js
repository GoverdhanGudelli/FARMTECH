// script.js

function toggleChat() {
    const chat = document.getElementById('chat-container');
    chat.classList.toggle('hidden');
}

function sendMessage() {
    const input = document.getElementById('user-input');
    const message = input.value.trim();
    if (!message) return;

    const log = document.getElementById('chat-log');
    const userMsg = document.createElement('div');
    userMsg.textContent = 'You: ' + message;
    log.appendChild(userMsg);

    const botReply = document.createElement('div');
    botReply.textContent = 'Bot: This is a response to "' + message + '"';
    log.appendChild(botReply);

    input.value = '';
    log.scrollTop = log.scrollHeight;
}
