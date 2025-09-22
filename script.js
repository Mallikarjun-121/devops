const input = document.getElementById('chat-input');
const typingIndicator = document.getElementById('typing-indicator');

let typingTimeout = null;
const TYPING_TIMER_LENGTH = 1000; // 1 second

// Function to show typing indicator
function showTypingIndicator() {
  typingIndicator.classList.remove('hidden');
}

// Function to hide typing indicator
function hideTypingIndicator() {
  typingIndicator.classList.add('hidden');
}

// Listen for user typing
input.addEventListener('input', () => {
  showTypingIndicator();

  // Clear previous timeout
  clearTimeout(typingTimeout);

  // Set new timeout
  typingTimeout = setTimeout(() => {
    hideTypingIndicator();
  }, TYPING_TIMER_LENGTH);
});

// Optional: Hide typing indicator if message is sent
input.addEventListener('keypress', (event) => {
  if (event.key === 'Enter') {
    hideTypingIndicator();
    const message = input.value.trim();
    if (message) {
      document.getElementById('messages').innerHTML += `<div>${message}</div>`;
      input.value = '';
    }
  }
});
