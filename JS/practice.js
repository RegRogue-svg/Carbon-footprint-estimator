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
    document.getElementById("option-1").checked = false;
    document.getElementById("option-2-text").textContent = questionPool[qIndex].answers[1];
    document.getElementById("option-2").checked = false;
    document.getElementById("option-3-text").textContent = questionPool[qIndex].answers[2];
    document.getElementById("option-3").checked = false;
    document.getElementById("option-4-text").textContent = questionPool[qIndex].answers[3];
    document.getElementById("option-4").checked = false;
    document.getElementById("unsure").checked = false;
}

function checkQuestion() {
    let selectedAnswer = null;
    for (i=1;i<=4;i++){
        if (document.getElementById("option-"+i).checked){
            selectedAnswer = document.getElementById("option-"+i+"-text").textContent;
            break;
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
    score *= 10;
    document.getElementById("question-area").style.display = "none";
    document.getElementById("submit-button").style.display = "none";
    document.getElementById("score-display").textContent = score + "%!";
    let commentText;
    if (score >= 90){
        commentText = "Great Job! Now you know about Carbon Footprints!";
    }
    else if (score >= 80){
        commentText = "Nice! You're getting there, maybe take a look at the info page again!";
    }
    else if (score >= 60){
        commentText = "You get the basics, but haven't fully armed your brain just yet.";
    }
    else if (score >= 30){
        commentText = "Review the info page again";
    }
    else{
        commentText = "You must have not checked out our info page, go check it now!";
    }
    document.getElementById("comment").textContent = commentText;
    document.getElementById("results-display").style.display = "block";
}
function update() {
    usedQuestions.push(questionPool[qIndex]);
    checkQuestion();
    if (usedQuestions.length < 10){
        setQuestion();
    }
    else{
        endTest();
    }
}