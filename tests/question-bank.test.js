
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

// Load the existing PEP Open question bank.
const source = fs.readFileSync(
  path.join(__dirname, "../questions.js"),
  "utf8"
);

const questionBank = vm.runInNewContext(
  source + "\nquestionBank;"
);

// Validate the overall question bank.
test("Question bank exists and contains grades", () => {
  assert.ok(questionBank);
  assert.equal(typeof questionBank, "object");
  assert.ok(Object.keys(questionBank).length > 0);
});

// Confirm existing Grade 6 subjects are available.
test("Grade 6 Mathematics and Ability Test exist", () => {
  assert.ok(questionBank[6]);
  assert.ok(Array.isArray(questionBank[6].mathematics));
  assert.ok(Array.isArray(questionBank[6].ability));
  assert.ok(questionBank[6].mathematics.length >= 10);
  assert.ok(questionBank[6].ability.length >= 10);
});

// Validate every grade and subject.
for (const [grade, subjects] of Object.entries(questionBank)) {
  for (const [subject, questions] of Object.entries(subjects)) {

    test(`Grade ${grade} ${subject}: valid question list`, () => {
      assert.ok(Array.isArray(questions));
      assert.ok(questions.length > 0);
    });

    if (!Array.isArray(questions)) continue;

    const seenQuestions = new Set();

    questions.forEach((item, index) => {
      const label = `Grade ${grade} ${subject} Q${index + 1}`;

      test(`${label}: required properties`, () => {
        assert.ok(item && typeof item === "object");

        for (const property of [
          "question",
          "options",
          "answer",
          "topic",
          "explanation"
        ]) {
          assert.ok(
            Object.hasOwn(item, property),
            `${label}: missing ${property}`
          );
        }
      });

      test(`${label}: valid question text`, () => {
        assert.equal(typeof item.question, "string");
        assert.ok(item.question.trim().length > 0);
      });

      test(`${label}: four distinct options`, () => {
        assert.ok(Array.isArray(item.options));
        assert.equal(item.options.length, 4);

        for (const option of item.options) {
          assert.equal(typeof option, "string");
          assert.ok(option.trim().length > 0);
        }

        const normalized = item.options.map(
          option => option.trim().toLowerCase()
        );

        assert.equal(new Set(normalized).size, 4);
      });

      test(`${label}: valid answer index`, () => {
        assert.ok(Number.isInteger(item.answer));
        assert.ok(item.answer >= 0);
        assert.ok(item.answer <= 3);
      });

      test(`${label}: valid topic`, () => {
        assert.equal(typeof item.topic, "string");
        assert.ok(item.topic.trim().length > 0);
      });

      test(`${label}: valid explanation`, () => {
        assert.equal(typeof item.explanation, "string");
        assert.ok(item.explanation.trim().length > 0);
      });

      test(`${label}: no duplicate question`, () => {
        const normalized = item.question
          .trim()
          .toLowerCase()
          .replace(/\s+/g, " ");

        assert.ok(
          !seenQuestions.has(normalized),
          `${label}: duplicate question detected`
        );

        seenQuestions.add(normalized);
      });
    });
  }
}
