//this file holds the javascript code for the practice test.

//This array stores all questions that have already been asked.
let usedQuestions = [];
//This temporarily stores indexes to retrieve from the question.js array of questions.
let qIndex;
//This is just the score.
let score = 0;

//this function resets the question panel and displays a new question to the user.
function setQuestion() {
    //generates a random number for picking the quesiton from the questions.js file.
    qIndex = Math.floor(Math.random() * questionPool.length);
    //keeps generating random indexes and retrieving them until a new question is found.
    while(usedQuestions.includes(questionPool[qIndex])){
        qIndex = Math.floor(Math.random() * questionPool.length);
    }
    //Changes the text content all of the text elements of the question panel to display the chosen question.
    //It also resets the radio buttons so that none of them are selected.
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

//This function checks the question of the
function checkQuestion() {
    //it firstly resets the previous checked answer just in case
    let selectedAnswer = null;
    //This for loop basically checks every option radiobutton that can be the correct answer until it finds the one that has been selected.
    for (i=1;i<=4;i++){
        if (document.getElementById("option-"+i).checked){
            selectedAnswer = document.getElementById("option-"+i+"-text").textContent;
            //breaking out of the loop since nothing else is needed.
            break;
        }
    }
    //This if statement initially checks if any possible answer was selected (excluding unsure),
    //  and then checks if the text content of that selected option matches the text of the correct answer.
    //Since the initial text content of the radio buttons and the answer they compare it to both come from the same thing, we don't have to worry about any unexpected changes.
    if (selectedAnswer != null && selectedAnswer === questionPool[qIndex].correctAnswer){
        score ++;
    }
}

//This function sets up the page for the practice test
function startTest() {
    //making all elements related to the practice question visible.
    document.getElementById("start-button").style.display = "none";
    document.getElementById("question-area").style.display = "block";
    document.getElementById("submit-button").style.display = "inline-block";
    document.getElementById("question-display").style.display = "block";
    //calls the update question function (I defined this function in the middle since I was afraid to call any function below it.)
    setQuestion();
}

//This function sets up the page for displaying the results
function endTest() {
    //converts the score to a percentage from 1/10s
    score *= 10;
    //makes the question area dissappear
    document.getElementById("question-area").style.display = "none";
    document.getElementById("submit-button").style.display = "none";
    //updates the text content of the results display to be accurate
    document.getElementById("score-display").textContent = score + "%!";
    let commentText;
    //sets commentText to a set phrase based on the score you got.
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
    //final tweak of html before displaying
    document.getElementById("comment").textContent = commentText;
    document.getElementById("results-display").style.display = "block";
}
//This function checks if the test is over or not and acts accordingly
function update() {
    //Adds the curretly displayed question to the usedQuestions array
    usedQuestions.push(questionPool[qIndex]);
    //calls the method that updates the score based on accuracy
    checkQuestion();
    //checks if the test is over or not based on the amount of answered questions.
    if (usedQuestions.length < 10){
        setQuestion();
    }
    else{
        endTest();
    }
}