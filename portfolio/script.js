// Typing effect
const text = ["MERN Stack Developer", "Frontend Designer", "Problem Solver"];
let index = 0;
let charIndex = 0;
let currentText = "";
let typingText = document.getElementById("typing-text");

function type() {
  if (charIndex < text[index].length) {
    currentText += text[index].charAt(charIndex);
    typingText.innerHTML = currentText;
    charIndex++;
    setTimeout(type, 100);
  } else {
    setTimeout(erase, 1000);
  }
}

function erase() {
  if (charIndex > 0) {
    currentText = currentText.slice(0, -1);
    typingText.innerHTML = currentText;
    charIndex--;
    setTimeout(erase, 50);
  } else {
    index = (index + 1) % text.length;
    setTimeout(type, 200);
  }
}

type();
