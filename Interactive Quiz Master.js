

const quizData = [
    {
        question: "What is JavaScript mainly used for?",
        options: ["Designing webpages", "Styling webpages", "Making webpages interactive", "Creating databases"],
        answer: 2    },
    {
        question: "Which tag is used to create a paragraph?",
        options: ["<h1>", "<p>", "<div>", "<span>"],
        answer: 1
    },
    {
        question:"Which keyword is used to declare a variable in JavaScript?",
        options:["var","let","const","All of the above"],
        answer:3
    },
    {
        question:"Which symbol is used for strict equality in JavaScript?",
        options:["==","===","=","!=="],
        answer:1
    },
    {
        question:"Which method prints output in the browser console?",
        options:["print()","console.log()","document.write()","log.console()"],
        answer:1
    }
];


let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("nextBtn");
const options = document.querySelectorAll(".option");
const scoreEl = document.getElementById("score");
const rebtn = document.getElementById("rebtn")

startQuiz();
function startQuiz(){
    nextButton.style.display ="block";
    rebtn.style.display = "none"

    

    const q = quizData[currentQuestion];
    questionEl.innerText = q.question;

    options.forEach((btn, index) => {
        btn.innerText = q.options[index]; 
        btn.classList.remove("correct","wrong");  

    });
    // showQuestion();
}

function checkAnswer(selected) {
    const correctIndex = quizData[currentQuestion].answer;
    if (selected === correctIndex){
        score++;
      options[selected].classList.add("correct");  
    }else {
        options[selected].classList.add("wrong");
        options[correctIndex].classList.add("correct");
    }
    

    scoreEl.innerText = "score: " + score;


}

function nextQuestion() {
    currentQuestion++;
    if(currentQuestion < quizData.length){
        startQuiz();
    }else{
        showResult();
    };
}

function showResult(){
    questionEl.innerText = `Quiz finished! You score: ${score}/${quizData.length}`;
    options.forEach(btn=>btn.style.display = "none");
    nextButton.style.display ="none";
    rebtn.style.display = "block"
    
}

nextButton.addEventListener("click",nextButton)




function restartQuiz(){
    currentQuestion = 0;
    score = 0;

    options.forEach(btn=>{
        btn.style.display ="block";
        btn.classList.remove("correct","wrong");
    })
    scoreEl.innerText = "score:0";
    startQuiz();
}

rebtn.addEventListener("click",restartQuiz);
options.forEach(btn=>{
    btn.classList.remove("correct","wrong");
});
    

