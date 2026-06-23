const questions = [
    { question: "What is 2 + 2?", answers: ["3", "4", "5", "6"], correct: 1 },
    { question: "What is the capital of France?", answers: ["London", "Berlin", "Paris", "Madrid"], correct: 2 }
];

let currentQuestionIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answerBtns = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");
const scoreContainer = document.getElementById("score-container");
const quizContainer = document.getElementById("quiz-container");

function showQuestion() {
    let q = questions[currentQuestionIndex];
    questionEl.innerText = q.question;
    answerBtns.innerHTML = "";
    q.answers.forEach((ans, i) => {
        const button = document.createElement("button");
        button.innerText = ans;
        button.classList.add("btn");
        button.addEventListener("click", () => selectAnswer(i, button));
        answerBtns.appendChild(button);
    });
}

function selectAnswer(index, btn) {
    const correct = questions[currentQuestionIndex].correct;
    if (index === correct) {
        score++;
        btn.classList.add("correct");
    } else {
        btn.classList.add("wrong");
    }
    Array.from(answerBtns.children).forEach(b => b.disabled = true);
    nextBtn.classList.remove("hide");
}

nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
        nextBtn.classList.add("hide");
    } else {
        quizContainer.innerHTML = `<h2>Quiz Completed!</h2><p>Your score: ${score}/${questions.length}</p><button onclick="location.reload()">Restart</button>`;
    }
});

showQuestion();