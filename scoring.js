
"use strict";

/**
 * Calculate assessment results.
 *
 * @param {Array} questions
 * @param {Array} selectedAnswers
 * @returns {Object} Assessment results
 */
function calculateScore(questions, selectedAnswers) {
  if (!Array.isArray(questions)) {
    throw new TypeError("Questions must be an array.");
  }

  if (!Array.isArray(selectedAnswers)) {
    throw new TypeError("Answers must be an array.");
  }

  if (selectedAnswers.length > questions.length) {
    throw new RangeError("Too many submitted answers.");
  }

  let correct = 0;

  questions.forEach((question, index) => {
    if (
      !question ||
      !Array.isArray(question.options) ||
      !Number.isInteger(question.answer) ||
      question.answer < 0 ||
      question.answer >= question.options.length
    ) {
      throw new Error("Invalid question at index " + index);
    }

    const selected = selectedAnswers[index];

    if (selected === undefined || selected === null) {
      return;
    }

    if (
      !Number.isInteger(selected) ||
      selected < 0 ||
      selected >= question.options.length
    ) {
      throw new RangeError("Invalid answer at index " + index);
    }

    if (selected === question.answer) {
      correct++;
    }
  });

  const total = questions.length;

  const percentage = total === 0
    ? 0
    : Math.round((correct / total) * 100);

  return {
    correct,
    incorrect: total - correct,
    total,
    percentage
  };
}

/**
 * Return an internal practice performance descriptor.
 * These descriptors are not official PEP classifications.
 */
function getPerformanceLevel(percentage) {
  if (
    !Number.isFinite(percentage) ||
    percentage < 0 ||
    percentage > 100
  ) {
    throw new RangeError("Percentage must be between 0 and 100.");
  }

  if (percentage >= 90) {
    return "Excellent Practice Performance";
  }

  if (percentage >= 75) {
    return "Strong Practice Performance";
  }

  if (percentage >= 50) {
    return "Developing Performance";
  }

  return "Further Practice Recommended";
}

// Make functions available to Node.js automated tests.
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    calculateScore,
    getPerformanceLevel
  };
}
