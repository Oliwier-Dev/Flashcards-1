const ui = {
    progress:        document.querySelector("#progress"),
    flashcardCount:  document.querySelector("#flashcardCount"),
    questionText:    document.querySelector("#questionText"),
    backBtn:         document.querySelector("#backBtn"),
    showHideAnswer:  document.querySelector("#show-hideAnswerBtn"),
    nextBtn:         document.querySelector("#nextBtn")
};

const kb = [];
let currentQuestion = 0;
let questionDisplayed = true;

window.addEventListener("DOMContentLoaded", async () => {
    const response = await fetch("kb.JSON");
    const data = await response.json();

    data.forEach(item => {
        kb.push(item);
    });

    loadCurrentQuestion();
});

// Navigation

ui.backBtn.addEventListener("click", backBtnOperation);
ui.showHideAnswer.addEventListener("click", showHideAnswer);
ui.nextBtn.addEventListener("click", nextBtnOperation);

function backBtnOperation () {
    if (currentQuestion === 0) {
        return;
    } else {
        currentQuestion--;
        loadCurrentQuestion();
    }
    updateProgressBar();
}

function showHideAnswer () {
    if (questionDisplayed === true) {
        loadCurrentAnswer();
        questionDisplayed = false;
        return;
    } else {
        loadCurrentQuestion();
        questionDisplayed = true;
    }
}

function nextBtnOperation () {
    if (currentQuestion === 19) {
        return;
    } else {
        currentQuestion++;
        loadCurrentQuestion();
    }
    updateProgressBar();
}

// Update Question

function loadCurrentQuestion () {
    ui.questionText.textContent = kb[currentQuestion].question;
    questionDisplayed = true;
}

function loadCurrentAnswer () {
    ui.questionText.textContent = kb[currentQuestion].answer;
}

// Update progress bar 

function updateProgressBar () {
    ui.flashcardCount.textContent = `${currentQuestion + 1} / 20`
    const questionNumber = currentQuestion + 1;
    const doneFlashCards = questionNumber / 20 * 100;
    ui.progress.style.width = doneFlashCards + "%"
}