
const resultContainer = document.getElementById("results-container");

if (resultContainer) {
 
  const urlParams = new URLSearchParams(window.location.search);
  const score = parseInt(urlParams.get("score"));
  const total = parseInt(urlParams.get("total"));

  const resultText = document.getElementById("result-text");
  resultText.textContent = `🎯 You scored ${score} out of ${total}!`;

 
  const message = document.getElementById("message");
  const percentage = (score / total) * 100;

  if (percentage === 100) {
    message.textContent = "🏆 Excellent! Perfect score — you’re a Quiz Master!";
    message.style.color = "#2e7d32";
  } else if (percentage >= 70) {
    message.textContent = "👏 Great job! You know your stuff!";
    message.style.color = "#388e3c";
  } else if (percentage >= 40) {
    message.textContent = "🙂 Good try! Keep practicing!";
    message.style.color = "#f57c00";
  } else {
    message.textContent = "💪 Don’t give up! Try again to improve your score!";
    message.style.color = "#d32f2f";
  }

 
  const restartBtn = document.getElementById("restart-btn");
  restartBtn.addEventListener("click", () => {
    window.location.href = "index.html";
  });
}

