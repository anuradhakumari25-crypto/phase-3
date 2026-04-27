
const questions = [
    {
        question: "What is JavaScript?",
        answers: [
            { text: "Programming language", correct: true },
            { text: "Database", correct: false },
            { text: "Operating System", correct: false },
            { text: "Browser", correct: false }
        ]
    },
    {
        question: "Which keyword is used to declare a variable?",
        answers: [
            { text: "var", correct: true },
            { text: "int", correct: false },
            { text: "string", correct: false },
            { text: "float", correct: false }
        ]
    },
    {
        question: "Which method is used to print in console?",
        answers: [
            { text: "console.log()", correct: true },
            { text: "print()", correct: false },
            { text: "log()", correct: false },
            { text: "write()", correct: false }
        ]
    },
    {
        question: "Which is used to select element in DOM?",
        answers: [
            { text: "getElementById()", correct: true },
            { text: "select()", correct: false },
            { text: "query()", correct: false },
            { text: "find()", correct: false }
        ]
    },
    {
        question: "Which symbol is used for comments in JS?",
        answers: [
            { text: "//", correct: true },
            { text: "#", correct: false },
            { text: "<!-- -->", correct: false },
            { text: "**", correct: false }
        ]
    },
    {
        question: "Which operator is used for OR condition?",
        answers: [
            { text: "||", correct: true },
            { text: "&&", correct: false },
            { text: "!", correct: false },
            { text: "=", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons= document.getElementById("answer-buttons");
const nextButton= document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();


}
function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". "+ currentQuestion.question;


currentQuestion.answers.forEach(answer =>{
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);
    if(answer.correct){
        button.dataset.correct = answer.correct;
    }
    button.addEventListener("click",selectAnswer);

    
});


}

function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
       answerButtons.removeChild(answerButtons.firstChild); 
    }
}
function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `you scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "play Again";
    nextButton.style.display = "block";
}
 
function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length ){
        showQuestion();
    }else{
        showScore();
    }
};

nextButton.addEventListener("click",()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})


startQuiz();