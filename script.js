const questions = [
    {
        question: "What is the capital of France?",
        options: ["Berlin", "London", "Paris", "Madrid"],
        answer: "Paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: "Mars"
    },
    {
        question: "Who wrote 'Hamlet'?",
        options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"],
        answer: "William Shakespeare"
    }
     
    
];

const questionEl = document.getElementById('question');
const optionsBtns = document.querySelectorAll('.option-btn');
const nextBtn = document.getElementById('next-btn');
const resultDiv = document.getElementById('result');

let currentQuestion = 0;
let score = 0;

function showQuestion() {
    const q = questions[currentQuestion];
    questionEl.textContent = q.question;
    optionsBtns.forEach((btn, index) => {
        btn.textContent = q.options[index];
        btn.disabled = false;
        btn.style.background = '#eee';
    });
}

optionsBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const selected = btn.textContent;
        const correct = questions[currentQuestion].answer;
        if (selected === correct) {
            score++;
            btn.style.background = '#28a745';
        } else {
            btn.style.background = '#dc3545';
        }
        optionsBtns.forEach(b => b.disabled = true);
    });
});

nextBtn.addEventListener('click', () => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    document.getElementById('quiz').classList.add('hidden');
    resultDiv.classList.remove('hidden');
    resultDiv.textContent = `You scored ${score} out of ${questions.length}!`;
}

showQuestion();
