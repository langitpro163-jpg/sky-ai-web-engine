const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

const USER_NAME = "Langit Candra Buana";

function appendMessage(role, text) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', role);
    msgDiv.innerHTML = `<p>${text}</p>`;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    appendMessage('user', text);
    userInput.value = '';

    // Loading indicator
    const loadingDiv = document.createElement('div');
    loadingDiv.classList.add('message', 'ai', 'loading');
    loadingDiv.innerHTML = `<p>Processing signal...</p>`;
    chatMessages.appendChild(loadingDiv);

    try {
        const encodedText = encodeURIComponent(text);
        const apiUrl = `https://api.nexray.eu.cc/ai/gemini?text=${encodedText}`;
        
        const response = await fetch(apiUrl);
        const data = await response.json();
        
        chatMessages.removeChild(loadingDiv);
        
        if (data && data.result) {
            appendMessage('ai', data.result);
        } else {
            appendMessage('ai', "The cosmic signal was lost. Please try again.");
        }
    } catch (error) {
        chatMessages.removeChild(loadingDiv);
        appendMessage('ai', "Error: Interstellar interference detected.");
        console.error(error);
    }
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});
