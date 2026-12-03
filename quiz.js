const quizQuestions = [
  { question: "Which team has won the most Formula 1 Constructors' Championships?", answer: "ferrari" },
  { question: "Which circuit hosts the Italian Grand Prix?", answer: "monza" },
  { question: "How many points does a race winner get in a standard Formula 1 Grand Prix?", answer: "25" },
  { question: "Which tire compound has the softest grip by default: soft, medium, or hard?", answer: "soft" },
  { question: "What color flag means the race or session is stopped immediately?", answer: "red" },
  { question: "Which driver won the 2021 Formula 1 World Drivers' Championship?", answer: "max verstappen" }
];

function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    const rawInput = prompt(quizQuestions[i].question);

    if (rawInput === null) {
      alert("Quiz cancelled.");
      return;
    }

    const userAnswer = rawInput.toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    if (userAnswer === correctAnswer) {
      alert("Correct!");
      score++;
    } else {
      alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
    }
  }

  alert("Quiz over! Your final score is " + score + " out of " + quizQuestions.length + ".");
}

runQuiz();