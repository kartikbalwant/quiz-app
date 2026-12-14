
console.log("Quiz App Connected!");

let question = document.querySelector(".question");
let options = document.querySelectorAll(".answer");
let progres = document.querySelector(".pro-fill");
let next = document.querySelector(".next");
let previous = document.querySelector(".previous");
let score = document.querySelector(".score");
let quizBox = document.querySelector(".box");
let resultBox = document.querySelector(".result-box");
let finalScore = document.querySelector(".final-score");
let finalpercentage =document.querySelector(".final-percentage");
let resultfill = document.querySelector(".result-fill");
let restart = document.querySelector(".btn");

let questions = [
    {
        question: "What does 'Delulu' mean?",
        options: [
            "Being confident",
            "Being Delusional",
            "Being famous",
            "Being rich"
        ],
        correctAnswer: "Being Delusional"
    },
    {
        question: "What does 'Rizz' mean?",
        options: [
            "Confidence / flirting skills",
            "Being rich",
            "Being lazy",
            "Being famous"
        ],
        correctAnswer: "Confidence / flirting skills"
    },
    {
        question: "What does 'It's giving...' mean?",
        options: [
            "Giving someone money",
            "Something has a particular vibe",
            "Asking for help",
            "Sharing food"
        ],
        correctAnswer: "Something has a particular vibe"
    },
    {
        question: "What does 'NPC energy' mean?",
        options: [
            "Someone who is very intelligent",
            "Someone acting like a background character",
            "Someone who loves gaming",
            "Someone who is famous"
        ],
        correctAnswer: "Someone acting like a background character"
    },
    {
        question: "What does 'IYKYK' stand for?",
        options: [
            "If You Know, You Know",
            "I Know You Know",
            "It's Your Knowledge",
            "I Wish You Knew"
        ],
        correctAnswer: "If You Know, You Know"
    }
];

let currentQuestion = 0;
let userScore = 0;

// Store selected answers
let userAnswers = new Array(questions.length).fill(null);


// DISPLAY QUESTION
function showQuestion() {

    question.innerText = questions[currentQuestion].question;

    // Update progress bar
    let progress = ((currentQuestion + 1) / questions.length) * 100;
    progres.style.width = `${progress}%`;

    // Display options
    options.forEach(function(option, index) {

        option.innerText = questions[currentQuestion].options[index];

        option.classList.remove("correct", "wrong");
        option.disabled = false;

    });

    // Restore previously selected answer
    let selectedAnswer = userAnswers[currentQuestion];

    if (selectedAnswer !== null) {

        options[selectedAnswer].classList.add(
            questions[currentQuestion].options[selectedAnswer] ===
            questions[currentQuestion].correctAnswer
                ? "correct"
                : "wrong"
        );

        options.forEach(function(btn) {
            btn.disabled = true;
        });

    }

    // Update score
    score.innerText = `Score: ${userScore}`;

    // Previous button
    previous.disabled = currentQuestion === 0;


}


// ANSWER CLICK EVENT
options.forEach(function(option, index) {

    option.addEventListener("click", function() {

        // Prevent multiple attempts
        if (userAnswers[currentQuestion] !== null) {
            return;
        }

        // Store selected answer
        userAnswers[currentQuestion] = index;

        if (option.innerText === questions[currentQuestion].correctAnswer) {

            option.classList.add("correct");
            userScore++;


        } else {

            option.classList.add("wrong");

        }

        // Disable all options
        options.forEach(function(btn) {
            btn.disabled = true;
        });

        score.innerText = `Score: ${userScore}`;

    });

});


// NEXT BUTTON
next.addEventListener("click", function() {

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;
        showQuestion();

    } else {

        quizBox.style.display = "none";
        resultBox.style.display = "block";
        finalScore.innerText = `${userScore}/${questions.length}`;
        finalpercentage.innerText =`${userScore/questions.length * 100}%`;
        resultfill.style.width = `${userScore/questions.length * 100}%`;
    }

});


// PREVIOUS BUTTON
previous.addEventListener("click", function() {

    if (currentQuestion > 0) {

        currentQuestion--;
        showQuestion();

    }

});

restart.addEventListener("click", function() {
    window.location.reload();
});

// INITIAL QUESTION
showQuestion();


