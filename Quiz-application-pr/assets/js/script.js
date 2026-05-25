const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
      "Hyper Tool Multi Language"
    ],
    correct : 0
  },
  {
    question: "Which language is used for styling web pages?",
    answers: ["HTML", "JQuery", "CSS", "XML"],
    correct: 2
  },
  {
    question: "Which language is used for web development?",
    answers: ["Python", "Java", "JavaScript", "C++"],
    correct: 2
  },
  {
    question: "What year was JavaScript created?",
    answers: ["1995", "2000", "1989", "2005"],
    correct: 0
  },
  {
    question: "Which company developed JavaScript?",
    answers: ["Google", "Netscape", "Microsoft", "Apple"],
    correct: 1
  },
  {
    question: "What does CSS stand for?",
    answers: [
      "Creative Style Sheets",
      "Computer Style Sheets",
      "Cascading Style Sheets",
      "Colorful Style Sheets"
    ],
    correct: 2
  },
  {
    question: "Inside which HTML element do we put JavaScript?",
    answers: ["<script>", "<js>", "<javascript>", "<code>"],
    correct: 0
  },
  {
    question: "Which HTML tag creates a hyperlink?",
    answers: ["<a>", "<link>", "<href>", "<hyper>"],
    correct: 0
  },
  {
    question: "Which property changes text color in CSS?",
    answers: ["font-color", "text-color", "color", "background"],
    correct: 2
  },
  {
    question: "How do you write a comment in JavaScript?",
    answers: [
      "<!-- comment -->",
      "// comment",
      "** comment **",
      "## comment"
    ],
    correct: 1
  },
  {
    question: "Which symbol is used for IDs in CSS?",
    answers: [".", "#", "*", "&"],
    correct: 1
  },
  {
    question: "Which HTML tag is used for images?",
    answers: ["<picture>", "<img>", "<image>", "<src>"],
    correct: 1
  },
  {
    question: "Which method displays data in console?",
    answers: [
      "console.log()",
      "print()",
      "display()",
      "show()"
    ],
    correct: 0
  },
  {
    question: "What does DOM stand for?",
    answers: [
      "Document Object Model",
      "Data Object Method",
      "Desktop Oriented Mode",
      "Document Orientation Model"
    ],
    correct: 0
  },
  {
    question: "Which operator means strict equality in JS?",
    answers: ["==", "=", "===", "!="],
    correct: 2
  },
  {
    question: "How do you declare a variable in JS?",
    answers: ["v x", "int x", "let x", "string x"],
    correct: 2
  },
  {
    question: "Which keyword creates a function?",
    answers: ["method", "func", "function", "define"],
    correct: 2
  },
  {
    question: "Which HTML element is used for the largest heading?",
    answers: ["<heading>", "<h6>", "<head>", "<h1>"],
    correct: 3
  },
  {
    question: "Which CSS property controls spacing inside elements?",
    answers: ["margin", "padding", "border", "gap"],
    correct: 1
  },
  {
    question: "Which method converts JSON to object?",
    answers: [
      "JSON.parse()",
      "JSON.stringify()",
      "JSON.convert()",
      "JSON.object()"
    ],
    correct: 0
  }
];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionText = document.getElementById("question");
const answersContainer = document.getElementById("answers");

const questionNumber = document.getElementById("question-number");
const progressBar = document.getElementById("progress-bar");

const scoreText = document.getElementById("score");
const resultMessage = document.getElementById("result-message");

const timeText = document.getElementById("time");

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;


startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

function startQuiz() {
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

 currentQuestion = 0;
 score = 0;

  showQuestion();
}

function showQuestion() {
  resetState();

  

  let q = questions[currentQuestion];

  questionNumber.textContent = currentQuestion + 1;

  progressBar.style.width =
    ((currentQuestion + 1) / questions.length) * 100 + "%";

  questionText.textContent = q.question;

  q.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.innerText = answer;
    button.classList.add("answer-btn");

    button.addEventListener("click", () =>
      selectAnswer(index, button)
    );

    answersContainer.appendChild(button);
  });

  startTimer();
}

function resetState() {
  nextBtn.classList.add("hidden");
  answersContainer.innerHTML = "";

  clearInterval(timer);
  timeLeft = 15;
  timeText.textContent = timeLeft;
}

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timeText.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timer);
      disableAnswers();
      nextBtn.classList.remove("hidden");
    }
  }, 1000);
}

function selectAnswer(index, button) {
  clearInterval(timer);

  const correctIndex = questions[currentQuestion].correct;

  const buttons = document.querySelectorAll(".answer-btn");

  buttons.forEach((btn, i) => {
    btn.disabled = true;

    if (i === correctIndex) {
      btn.classList.add("correct");
    }
  });

  if (index === correctIndex) {
    score++;
    button.classList.add("correct");
  } else {
    button.classList.add("wrong");
  }

  nextBtn.classList.remove("hidden");
}

function disableAnswers() {
  const correctIndex = questions[currentQuestion].correct;

  const buttons = document.querySelectorAll(".answer-btn");

  buttons.forEach((btn, i) => {
    btn.disabled = true;

    if (i === correctIndex) {
      btn.classList.add("correct");
    }
  });
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  scoreText.textContent = score;

  if (score >= 18) {
    resultMessage.textContent = "Excellent Performance!";
  } else if (score >= 12) {
    resultMessage.textContent = "Great Job!";
  } else if (score >= 7) {
    resultMessage.textContent = "Good Try!";
  } else {
    resultMessage.textContent = "Keep Practicing!";
  }
}

function restartQuiz() {
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
}


