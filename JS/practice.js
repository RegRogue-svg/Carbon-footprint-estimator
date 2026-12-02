let usedQuestions = [];
let qIndex;
let score = 0;

function setQuestion() {
    qIndex = Math.floor(Math.random() * questionPool.length);
    while(usedQuestions.includes(questionPool[qIndex])){
        qIndex = Math.floor(Math.random() * questionPool.length);
    }
    document.getElementById("question-display").textContent = questionPool[qIndex].question;
    document.getElementById("option-1-text").textContent = questionPool[qIndex].answers[0];
    document.getElementById("option-2-text").textContent = questionPool[qIndex].answers[1];
    document.getElementById("option-3-text").textContent = questionPool[qIndex].answers[2];
    document.getElementById("option-4-text").textContent = questionPool[qIndex].answers[3];
}
let selectedAnswer;
function checkQuestion() {
    for (i=1;i<=4;i++){
        if (document.getElementById("option-"+i).checked){
            selectedAnswer = document.getElementById("option-"+i+"-text").textContent;
        }
    }
    if (selectedAnswer === questionPool[qIndex].correctAnswer){
        score ++;
    }
}

function startTest() {
    document.getElementById("start-button").style.display = "none";
    document.getElementById("question-area").style.display = "block";
    document.getElementById("submit-button").style.display = "inline-block";
    document.getElementById("question-display").style.display = "block";
    setQuestion();
}

function endTest() {
    score /= 10;

}
function update() {
    usedQuestions.push(questionPool[qIndex]);
    if (usedQuestions.length < 10){
        setQuestion();
    }
    else{
        endTest();
    }
}