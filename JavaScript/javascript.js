// Store registered user details
function storeUser() {

    const name = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (validateInput(name, email, password)) {

        let usrObject = {};

        usrObject.usrname = name;
        usrObject.usremail = email;
        usrObject.usrpassword = password;

        localStorage[usrObject.usremail] = JSON.stringify(usrObject);

        document.getElementById("feedback").innerHTML ="<b>Registration Successful</b>";

        // Clear input fields
        document.getElementById("username").value = "";
        document.getElementById("email").value = "";
        document.getElementById("password").value = "";
    }
}

// Check user login details
function loginUser() {

    const name = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    if (validateInput(name, email, password)) {
        if (localStorage[email] === undefined) {
            document.getElementById("feedback").innerHTML = "Email not recognized.";
        }

        else {
            let usrObj = JSON.parse(localStorage[email]);
            if (name === usrObj.usrname &&
                email === usrObj.usremail &&
                password === usrObj.usrpassword) {
                document.getElementById("feedback").innerHTML = usrObj.usrname + " Logged in successfully!";
                sessionStorage.loggedInUsrEmail = usrObj.usremail;
            }

            else {
                document.getElementById("feedback").innerHTML = "Incorrect username, email or password. Try again.";
            }
        }
    }
}

// Validate registration and login inputs
function validateInput(name, email, password) {

    let errorMessage = "";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const feedback  = document.getElementById("feedback");
    feedback.innerHTML = "";

    if (name.trim() === "") {
        errorMessage += "Username is required.<br>";
    }

    if (email.trim() === "") {
        errorMessage += "Email is required.<br>";
    }

    else if (!emailRegex.test(email)) {
        errorMessage += "Please enter a valid email address.<br>";
    }

    if (password.trim() === "") {
        errorMessage += "Password is required.<br>";
    }

    if(errorMessage.length > 0) {
        feedback.innerHTML = errorMessage;
        return false;
    }
    return true;
}

// Save player scores
function saveScore(username, score) {
    let scores = JSON.parse(localStorage.getItem("leaderboard")) || [];

    scores.push({ username: username, score: score });

    localStorage.setItem("leaderboard", JSON.stringify(scores));
}

// Display scores from highest to lowest
function displayLeaderboard() {
    let scores = JSON.parse(localStorage.getItem("leaderboard")) || [];
    let table = document.getElementById("leaderboard-body");

    table.innerHTML = "";
    scores.sort((a, b) => b.score - a.score);

    scores.forEach((player, index) => {
        table.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${player.username}</td>
                <td>${player.score}</td>
            </tr>`;
    });
}

// Game questions and answers
let questions = [
    {question: "What creature rises from the dead?", answers: ["Zombie", "Vampire", "Ghost"], correct: "Zombie"},
    {question: "Which animal is linked to witches?", answers: ["Dog", "Black cat", "Horse"], correct: "Black cat"},
    {question: "What are vampires afraid of?", answers: ["Garlic", "Water", "Fire"], correct: "Garlic"},
    {question: "Where do ghosts supposedly live?", answers: ["Haunted houses", "Schools", "Hotels"], correct: "Haunted houses"},
    {question: "What creature transforms during a full moon?", answers: ["Zombie", "Werewolf", "Vampire"], correct: "Werewolf"},
    {question: "Which night is associated with ghosts?", answers: ["Christmas", "Halloween", "Easter"], correct: "Halloween"},
    {question: "What destroys a vampire in folklore?", answers: ["Wooden stake", "Silver coin", "Mirror"], correct: "Wooden stake"},
    {question: "What is a group of witches called?", answers: ["Coven", "Pack", "Tribe"], correct: "Coven"},
    {question: "What is the fear of darkness called?", answers: ["Nyctophobia", "Arachnophobia", "Acrophobia"], correct: "Nyctophobia"},
    {question: "Which creature is known for drinking blood?", answers: ["Goblin", "Vampire", "Mermaid"], correct: "Vampire"},
    {question: "Who rules the Greek underworld?", answers: ["Zeus", "Hades", "Poseidon"], correct: "Hades"},
    {question: "What might a haunted object contain?", answers: ["A spirit", "A treasure", "A coin"], correct: "A spirit"},
    {question: "Which bird is often linked to death?", answers: ["Parrot", "Raven", "Swan"], correct: "Raven"},
    {question: "Who carries souls across the river in Greek mythology?", answers: ["Charon", "Hercules", "Apollo"], correct: "Charon"},
    {question: "What do zombies traditionally crave?", answers: ["Chocolate", "Brains", "Gold"], correct: "Brains"}
];

// Track the current question and score
let currentQuestion = 0;
let score = 0;

// Display the current question and answers
function displayQuestion() {
    let q = questions[currentQuestion];
    document.getElementById("question").textContent = q.question;
    let answers = document.getElementById("answers");
    answers.innerHTML = "";

    q.answers.forEach(answer => {
        answers.innerHTML += `<label><input type="radio" name="answer" value="${answer}"> ${answer}</label>`;
    });
}

// Check the selected answer and move forward
function nextQuestion() {
    let selected = document.querySelector('input[name="answer"]:checked');

    if (!selected) {
        document.getElementById("feedback").textContent = "Please choose an answer.";
        return;
    }

    if (selected.value === questions[currentQuestion].correct) {
        score += 10;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        displayQuestion();
        document.getElementById("score").textContent = score;
    } else {
        finishGame();
    }
}

// End the game and save the player's score
function finishGame() {
    document.getElementById("question").textContent = "GAME OVER";
    document.getElementById("answers").innerHTML = "";
    document.getElementById("score").textContent = score;

    let email = sessionStorage.getItem("loggedInUsrEmail");

    if (email && localStorage[email]) {
        let usrObj = JSON.parse(localStorage[email]);
        saveScore(usrObj.usrname, score);
    } else {
        document.getElementById("feedback").textContent = "Log in to save your score.";
    }
}

// Run the correct function for each page
if (document.getElementById("question")) {
    displayQuestion();
}

if (document.getElementById("leaderboard-body")) {
    displayLeaderboard();
}