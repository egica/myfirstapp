const questions = [
    {
        q: "The CEO's decision to downsize was a _____ pill to swallow for the long-term employees.",
        options: ["bitter", "sour", "hard", "tough"],
        answer: "bitter"
    },
    {
        q: "After months of investigation, the police finally managed to _____ the conspiracy.",
        options: ["unearth", "unravel", "disentangle", "expose"],
        answer: "unravel"
    },
    {
        q: "His speech was full of _____, making it difficult to understand his actual point.",
        options: ["verbiage", "brevity", "clarity", "eloquence"],
        answer: "verbiage"
    },
    {
        q: "She has an _____ ability to predict market trends before they happen.",
        options: ["uncanny", "unearthly", "opaque", "aberrant"],
        answer: "uncanny"
    },
    {
        q: "The negotiations reached a _____ when neither side refused to compromise.",
        options: ["stalemate", "pinnacle", "conundrum", "abeyance"],
        answer: "stalemate"
    },
    {
        q: "To 'egg someone on' means to:",
        options: ["Encourage someone to do something unwise", "Throw food at someone", "Mock someone's ideas", "Help someone cook"],
        answer: "Encourage someone to do something unwise"
    },
    {
        q: "If a plan is 'in abeyance', it is:",
        options: ["Temporarily suspended", "In the final stages", "Under heavy criticism", "Operating successfully"],
        answer: "Temporarily suspended"
    },
    {
        q: "Which word is a synonym for 'fastidious'?",
        options: ["Meticulous", "Indifferent", "Sluggish", "Voracious"],
        answer: "Meticulous"
    },
    {
        q: "He is a 'dark horse' in the upcoming election. This means:",
        options: ["He is a candidate little is known about", "He has a criminal record", "He is the favorite to win", "He is very pessimistic"],
        answer: "He is a candidate little is known about"
    },
    {
        q: "The government's policy was criticized for being _____, lacking any real substance.",
        options: ["vapid", "trenchant", "cogent", "poignant"],
        answer: "vapid"
    }
];

let currentQuestionIndex = 0;
let score = 0;

const questionElement = document.getElementById('question');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultElement = document.getElementById('result');

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText = `${currentQuestionIndex + 1}. ${currentQuestion.q}`;

    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option');
        button.addEventListener('click', () => selectAnswer(button, currentQuestion.answer));
        answerButtonsElement.appendChild(button);
    });
}

function resetState() {
    nextButton.style.display = "none";
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

function selectAnswer(selectedBtn, correctAnswer) {
    const allButtons = document.querySelectorAll('.option');
    allButtons.forEach(btn => btn.disabled = true); // Disable after selection

    if (selectedBtn.innerText === correctAnswer) {
        selectedBtn.style.background = "#2ecc71";
        selectedBtn.style.color = "white";
        score++;
    } else {
        selectedBtn.style.background = "#e74c3c";
        selectedBtn.style.color = "white";
        // Highlight correct answer
        allButtons.forEach(btn => {
            if(btn.innerText === correctAnswer) btn.style.background = "#2ecc71";
        });
    }
    nextButton.style.display = "block";
}

nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
});

function showScore() {
    resetState();
    questionElement.innerText = `Kuis Selesai!`;
    resultElement.innerHTML = `Skor Anda: ${score} dari ${questions.length}`;
    nextButton.innerHTML = "Main Lagi";
    nextButton.style.display = "block";
    nextButton.onclick = () => location.reload();
}

startQuiz();
