const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestion =[
    {
        question: " Which is the only country in the world that has a non-rectangular national flag?",
        answers :[
            { text:" Bhutan", correct: false},
              { text:"  Nepal", correct: true},
                { text:"  Switzerland", correct: false},
                  { text:" Vatican City", correct: false},
        ],
    },
   {
        question: " The element with the highest melting point is: ",
        answers :[
            { text:"Osmium", correct: false},
              { text:" Tantalum ", correct: false},
                { text:"Tungsten", correct: true},
                  { text:"Rhenium", correct: false},
        ],
    },
     {
        question: "  In which year did the United Nations officially come into existence? ",
        answers :[
            { text:"  1944", correct: false},
              { text:"   1945", correct: true},
                { text:"  1946", correct: false},
                  { text:"  1947", correct: false},
        ],
    },
     {
        question: "The “Battle of Plassey” was fought in which year? ",
        answers :[
            { text:" 1747", correct: false},
              { text:"  1764", correct: false},
                { text:"  1772", correct: false},
                  { text:" 1757", correct: true},
        ],
    },  
{
             question: " Which is the deepest known point on Earth’s surface? ",
        answers :[
            { text:"  Tonga Trench", correct: false},
              { text:"  Puerto Rico Trench", correct: false},
                { text:"  Challenger Deep", correct: true},
                  { text:" Mariana Ridge", correct: false},
        ],
    },  
];

let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionSpan.textContent = quizQuestion.length;
maxScoreSpan.textContent = quizQuestion.length;

startButton.addEventListener("click",startQuiz)
restartButton.addEventListener("click",restartQuiz)

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;
    
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");
    showQuestion()
}

function showQuestion(){
    answersDisabled = false 
    const currentQuestion = quizQuestion[currentQuestionIndex]
    currentQuestionSpan.textContent = currentQuestionIndex + 1
    const progressPercent = (currentQuestionIndex / quizQuestion.length) * 100;
    progressBar.style.width = progressPercent + "%"
    questionText.textContent = currentQuestion.question
       answersContainer.innerHTML = "";
    currentQuestion.answers.forEach((answer) => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");

        button.dataset.correct = answer.correct;
        button.addEventListener("click",selectAnswer);
        answersContainer.appendChild(button);
    });
}
function selectAnswer(event){
    if (answersDisabled) return
    answersDisabled = true
    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";
    Array.from(answersContainer.children).forEach((button) => {
        if (button.dataset.correct === "true"){
            button.classList.add("correct");

        }else if (button === selectedButton){
            button.classList.add("incorrect");
        }
    }
);
if(isCorrect){
    score++;
    scoreSpan.textContent = score
}
setTimeout(() => {
    currentQuestionIndex++;
    if(currentQuestionIndex < quizQuestion.length){
        showQuestion()
    }else {
        showResult()
    }
},1000)
}
function showResult(){
    quizScreen.classList.remove("active")
    resultScreen.classList.add("active")
    finalScoreSpan.textContent = score;
    const percentage = (score/quizQuestion.length)*100
    if(percentage === 100){
      resultMessage.textContent = "Perfect! You're a genius!";  
    } else if(percentage >=80){
        resultMessage.textContent = "Great job! You know your stuff!";
    }else if(percentage >=60){
        resultMessage.textContent = "Good effort! Keep learning!";
    }else if(percentage>=40){
        resultMessage.textContent = "Not bad! Try again to improve!";
    }else{
        resultMessage.textContent = "Keep studying! You'll get better!";
    }
}
function restartQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;
    resultScreen.classList.remove("active");
    startScreen.classList.add("active");
}