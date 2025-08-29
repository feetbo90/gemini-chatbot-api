const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage('user', userMessage);
  input.value = '';
  input.focus();

  // Add temporary "Thinking..." message and keep reference
  const thinkingMsg = appendMessage('bot', 'Gemini is thinking...');

  try {
    const response = await fetch('http://localhost:3000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: [{ role: 'user', content: userMessage }]
      })
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();
    const aiReply = data && typeof data.result === 'string' ? data.result.trim() : null;

    if (aiReply) {
      updateMessage(thinkingMsg, aiReply);
    } else {
      updateMessage(thinkingMsg, 'Sorry, no response received.');
    }
  } catch (err) {
    updateMessage(thinkingMsg, 'Failed to get response from server.');
  }
});

// Appends a message to the chat box. Returns the DOM element for further updates.
function appendMessage(sender, text) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}

// Updates the text content of a message element.
function updateMessage(msgElement, newText) {
  if (msgElement) {
    msgElement.textContent = newText;
    chatBox.scrollTop = chatBox.scrollHeight;
  }
}
