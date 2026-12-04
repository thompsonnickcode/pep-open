
/*
 * PEP Open
 * Interactive Assessment Engine
 */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const assessment = document.getElementById("assessment");

    let questions = [];
    let responses = [];
    let currentQuestion = 0;
    let selectedGrade = 6;
    let selectedSubject = "";

    const subjectNames = {
        mathematics: "Mathematics",
        ability: "Ability Test"
    };

    // Enable Grade 6.

    const gradeButton = document.querySelector(
        '[data-grade="6"]'
    );

    gradeButton.disabled = false;
    gradeButton.textContent = "Start Learning";

    gradeButton.addEventListener("click", () => {
        selectedGrade = 6;
        showSubjects();
    });


    // Display available subjects.

    function showSubjects() {

        assessment.hidden = false;

        assessment.innerHTML = `
            <h2>Grade ${selectedGrade} Assessments</h2>

            <p>Choose a subject to begin practising.</p>

            <div class="assessment-subjects">

                <button class="quiz-button"
                        data-subject="mathematics">
                    Mathematics
                </button>

                <button class="quiz-button"
                        data-subject="ability">
                    Ability Test
                </button>

            </div>

            <p class="assessment-note">
                Each assessment contains 10 questions.
                No account is required.
            </p>
        `;

        assessment.querySelectorAll("[data-subject]")
            .forEach(button => {

                button.addEventListener("click", () => {
                    startAssessment(button.dataset.subject);
                });

            });

        focusAssessment();

    }


    // Start a new assessment.

    function startAssessment(subject) {

        selectedSubject = subject;

        questions = questionBank[selectedGrade][subject];

        responses = [];

        currentQuestion = 0;

        showQuestion();

    }


    // Display the current question.

    function showQuestion() {

        const question = questions[currentQuestion];

        const progress = Math.round(
            ((currentQuestion + 1) / questions.length) * 100
        );

        assessment.innerHTML = `

            <div class="quiz-heading">

                <h2>
                    Grade ${selectedGrade} —
                    ${subjectNames[selectedSubject]}
                </h2>

                <p>
                    Question ${currentQuestion + 1}
                    of ${questions.length}
                </p>

            </div>

            <progress
                class="quiz-progress"
                value="${progress}"
                max="100"
                aria-label="Assessment progress">
            </progress>

            <p class="question-topic">
                ${question.topic}
            </p>

            <h3 class="quiz-question">
                ${question.question}
            </h3>

            <form id="quiz-form">

                <fieldset class="quiz-options">

                    <legend>Choose one answer</legend>

                    ${question.options.map((option, index) => `

                        <label class="quiz-option">

                            <input
                                type="radio"
                                name="answer"
                                value="${index}"
                                required>

                            <span>
                                ${String.fromCharCode(65 + index)}.
                                ${option}
                            </span>

                        </label>

                    `).join("")}

                </fieldset>

                <button class="quiz-button" type="submit">
                    Submit Answer
                </button>

            </form>

            <button
                class="secondary-button"
                id="exit-quiz">
                Exit Assessment
            </button>

            <div id="answer-feedback"
                 aria-live="polite"></div>
        `;

        document.getElementById("quiz-form")
            .addEventListener("submit", checkAnswer);

        document.getElementById("exit-quiz")
            .addEventListener("click", () => {

                const confirmed = window.confirm(
                    "Exit this assessment? Your current answers will be lost."
                );

                if (confirmed) {
                    showSubjects();
                }

            });

        focusAssessment();

    }


    // Check and record an answer.

    function checkAnswer(event) {

        event.preventDefault();

        const form = event.currentTarget;

        const selected = form.querySelector(
            'input[name="answer"]:checked'
        );

        if (!selected) {
            return;
        }

        const chosenAnswer = Number(selected.value);

        const question = questions[currentQuestion];

        const isCorrect = chosenAnswer === question.answer;

        responses.push({
            question: question,
            selected: chosenAnswer,
            correct: isCorrect
        });

        // Prevent repeated submissions.

        form.querySelectorAll("input").forEach(input => {
            input.disabled = true;
        });

        form.querySelector('button[type="submit"]')
            .disabled = true;

        // Highlight correct and incorrect answers.

        form.querySelectorAll(".quiz-option")
            .forEach((option, index) => {

                if (index === question.answer) {
                    option.classList.add("correct-option");
                }

                if (index === chosenAnswer && !isCorrect) {
                    option.classList.add("incorrect-option");
                }

            });

        const feedback = document.getElementById(
            "answer-feedback"
        );

        feedback.innerHTML = `

            <div class="feedback-box
                ${isCorrect ? "correct-feedback" : "incorrect-feedback"}">

                <h3>
                    ${isCorrect ? "Correct!" : "Keep learning!"}
                </h3>

                <p>
                    Correct answer:
                    ${question.options[question.answer]}
                </p>

                <p>${question.explanation}</p>

            </div>

            <button class="quiz-button" id="next-question">

                ${currentQuestion === questions.length - 1
                    ? "View Results"
                    : "Next Question"}

            </button>
        `;

        const nextButton = document.getElementById(
            "next-question"
        );

        nextButton.addEventListener("click", () => {

            currentQuestion++;

            if (currentQuestion < questions.length) {
                showQuestion();
            } else {
                showResults();
            }

        });

        nextButton.focus();

    }


    // Calculate and display assessment results.

    function showResults() {

        const correctAnswers = responses.filter(
            response => response.correct
        ).length;

        const percentage = Math.round(
            (correctAnswers / questions.length) * 100
        );

        let performance;

        if (percentage >= 90) {
            performance = "Excellent practice performance";
        } else if (percentage >= 75) {
            performance = "Strong practice performance";
        } else if (percentage >= 50) {
            performance = "Developing understanding";
        } else {
            performance = "Further practice recommended";
        }

        const reviewTopics = [...new Set(

            responses
                .filter(response => !response.correct)
                .map(response => response.question.topic)

        )];

        assessment.innerHTML = `

            <div class="results-heading">

                <h2>Assessment Complete!</h2>

                <p>
                    Grade ${selectedGrade} —
                    ${subjectNames[selectedSubject]}
                </p>

                <div class="score-display">
                    ${percentage}%
                </div>

                <h3>${performance}</h3>

                <p>
                    ${correctAnswers} out of
                    ${questions.length} correct
                </p>

                <progress
                    class="quiz-progress"
                    value="${percentage}"
                    max="100"
                    aria-label="Assessment score">
                </progress>

            </div>

            <div class="review-topics">

                <h3>Recommended Areas for Review</h3>

                ${reviewTopics.length

                    ? `<ul>
                        ${reviewTopics.map(topic =>
                            `<li>${topic}</li>`
                        ).join("")}
                       </ul>`

                    : "<p>All questions answered correctly. Try another assessment!</p>"

                }

            </div>

            <h3>Detailed Answer Review</h3>

            ${responses.map((response, index) => `

                <article class="review-card
                    ${response.correct
                        ? "review-correct"
                        : "review-incorrect"}">

                    <h4>
                        Question ${index + 1} —
                        ${response.correct ? "Correct" : "Incorrect"}
                    </h4>

                    <p>${response.question.question}</p>

                    <p>
                        Your answer:
                        ${response.question.options[response.selected]}
                    </p>

                    <p>
                        Correct answer:
                        ${response.question.options[response.question.answer]}
                    </p>

                    <p>
                        ${response.question.explanation}
                    </p>

                </article>

            `).join("")}

            <div class="result-actions">

                <button class="quiz-button" id="retry-quiz">
                    Retry Assessment
                </button>

                <button class="secondary-button" id="change-subject">
                    Choose Another Subject
                </button>

            </div>

            <p class="assessment-note">
                This practice score is not an official
                PEP proficiency classification.
            </p>
        `;

        document.getElementById("retry-quiz")
            .addEventListener("click", () => {
                startAssessment(selectedSubject);
            });

        document.getElementById("change-subject")
            .addEventListener("click", showSubjects);

        focusAssessment();

    }


    // Move keyboard focus to the assessment.

    function focusAssessment() {

        assessment.focus({
            preventScroll: true
        });

        assessment.scrollIntoView({
            block: "start"
        });

    }

});
