 // =========================
// QUESTIONS
// =========================

const questions = [

{
question:"What does CPU stand for?",
answers:[
{text:"Central Processing Unit",correct:true},
{text:"Computer Processing Unit",correct:false},
{text:"Central Program Unit",correct:false},
{text:"Central Performance Utility",correct:false}
]
},

{
question:"Which language is used to create web page structure?",
answers:[
{text:"HTML",correct:true},
{text:"CSS",correct:false},
{text:"JavaScript",correct:false},
{text:"Python",correct:false}
]
},

{
question:"Which language is used for styling web pages?",
answers:[
{text:"HTML",correct:false},
{text:"CSS",correct:true},
{text:"Java",correct:false},
{text:"SQL",correct:false}
]
},

{
question:"Which language is used to make a website interactive?",
answers:[
{text:"JavaScript",correct:true},
{text:"Python",correct:false},
{text:"Java",correct:false},
{text:"C++",correct:false}
]
},

{
question:"Which database language is used to manage data?",
answers:[
{text:"SQL",correct:true},
{text:"HTML",correct:false},
{text:"CSS",correct:false},
{text:"Java",correct:false}
]
},

{
question:"Which company developed Java?",
answers:[
{text:"Sun Microsystems",correct:true},
{text:"Google",correct:false},
{text:"Apple",correct:false},
{text:"IBM",correct:false}
]
},

{
question:"What does RAM stand for?",
answers:[
{text:"Random Access Memory",correct:true},
{text:"Read Access Memory",correct:false},
{text:"Random Allocation Memory",correct:false},
{text:"Rapid Access Module",correct:false}
]
},

{
question:"Which of these is an Operating System?",
answers:[
{text:"Windows",correct:true},
{text:"Oracle",correct:false},
{text:"HTML",correct:false},
{text:"Python",correct:false}
]
},

{
question:"Which data structure follows FIFO?",
answers:[
{text:"Queue",correct:true},
{text:"Stack",correct:false},
{text:"Tree",correct:false},
{text:"Graph",correct:false}
]
},

{
question:"Which device is known as the brain of the computer?",
answers:[
{text:"CPU",correct:true},
{text:"Monitor",correct:false},
{text:"Mouse",correct:false},
{text:"Keyboard",correct:false}
]
}

];

// =========================
// VARIABLES
// =========================

let currentQuestion = 0;
let score = 0;
let timeLeft = 60;

const question = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("nextBtn");
const timer = document.getElementById("time");
const marks = document.getElementById("marks");
const progressBar = document.getElementById("progressBar");

// =========================
// START QUIZ
// =========================

loadQuestion();
startTimer();

// =========================
// LOAD QUESTION
// =========================

function loadQuestion(){

resetState();

let current = questions[currentQuestion];

question.innerHTML =
(currentQuestion + 1) + ". " + current.question;

progressBar.style.width =
((currentQuestion) / questions.length) * 100 + "%";

current.answers.forEach(answer=>{

let button = document.createElement("button");

button.innerHTML = answer.text;

button.classList.add("answer-btn");

button.addEventListener("click",()=>{

selectAnswer(button,answer.correct);

});

answerButtons.appendChild(button);

});

}

// =========================
// RESET
// =========================

function resetState(){

nextBtn.style.display="none";

answerButtons.innerHTML="";

}

// =========================
// ANSWER
// =========================

function selectAnswer(button,correct){

let buttons=document.querySelectorAll(".answer-btn");

buttons.forEach(btn=>btn.disabled=true);

if(correct){

button.classList.add("correct");

score++;

marks.innerHTML=score;

}else{

button.classList.add("wrong");

}

questions[currentQuestion].answers.forEach((answer,index)=>{

if(answer.correct){

buttons[index].classList.add("correct");

}

});

nextBtn.style.display="block";

}

// =========================
// NEXT
// =========================

nextBtn.addEventListener("click",()=>{

currentQuestion++;

if(currentQuestion<questions.length){

loadQuestion();

}
else{

finishQuiz();

}

});

// =========================
// TIMER
// =========================

function startTimer(){

let interval=setInterval(()=>{

timeLeft--;

timer.innerHTML=timeLeft;

if(timeLeft<=0){

clearInterval(interval);

finishQuiz();

}

},1000);

}

// =========================
// FINISH
// =========================

function finishQuiz(){

localStorage.setItem("score",score);

window.location.href="result.html";

}