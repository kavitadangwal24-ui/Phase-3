
const quizContainer = document.getElementById("quiz-container");

if (quizContainer) {
  const questions = [
    {
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "HighText Machine Language",
        "Hyperlinks Text Mark Language"
      ],
      answer: "Hyper Text Markup Language"
    },
    {
      question: "Which language is used for styling web pages?",
      options: ["HTML", "CSS", "JavaScript"],
      answer: "CSS"
    },
    {
      question: "Inside which HTML element do we put JavaScript?",
      options: ["<js>", "<script>", "<javascript>"],
      answer: "<script>"
    },
    {
      question: "Which symbol is used for comments in JavaScript?",
      options: ["//", "/* */", "#"],
      answer: "//"
    },
    {
      question: "Which company developed JavaScript?",
      options: ["Microsoft", "Netscape", "Google"],
      answer: "Netscape"
    }
  ];

  let currentQuestion = 0;
  let score = 0;

  function showQuestion() {
    const questionData = questions[currentQuestion];
    document.getElementById("question-text").textContent = questionData.question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    questionData.options.forEach(option => {
      const btn = document.createElement("button");
      btn.textContent = option;
      btn.addEventListener("click", () => checkAnswer(option));
      optionsDiv.appendChild(btn);
    });

    document.getElementById("progress-text").textContent =
      `Question ${currentQuestion + 1} of ${questions.length}`;
  }

  function showCorrectAnswer(correct) {
    const feedback = document.createElement("p");
    feedback.textContent = `❌ Wrong! The correct answer is: ${correct}`;
    feedback.style.color = "red";
    feedback.style.fontWeight = "bold";
    feedback.style.marginTop = "10px";

  
    document.getElementById("quiz-container").appendChild(feedback);

 
    setTimeout(() => {
      feedback.remove();
      showNextQuestion();
    }, 2000);
  }

  function showNextQuestion() {
    currentQuestion++;
    if (currentQuestion < questions.length) {
      showQuestion();
    } else {
      window.location.href = `results.html?score=${score}&total=${questions.length}`;
    }
  }

  function checkAnswer(selectedOption) {
    const correctAnswer = questions[currentQuestion].answer;

    if (selectedOption === correctAnswer) {
      score++;
      showNextQuestion();
    } else {
   
      showCorrectAnswer(correctAnswer);
    }
  }

  showQuestion();
}
