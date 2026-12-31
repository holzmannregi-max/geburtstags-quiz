const test = require("node:test");
const assert = require("node:assert/strict");
const { questions, results, calculateScores, calculateResult } = require("../quiz.js");

const resultIds = Object.keys(results);

test("das Quiz enthält zehn gültige Ja/Nein-Fragen", () => {
  assert.equal(questions.length, 10);
  questions.forEach((question) => {
    assert.ok(question.text.length > 0);
    ["yes", "no"].forEach((answer) => {
      assert.ok(Object.keys(question[answer]).length > 0);
      Object.entries(question[answer]).forEach(([id, points]) => {
        assert.ok(resultIds.includes(id));
        assert.ok(Number.isInteger(points) && points > 0);
      });
    });
  });
});

test("die Auswertung akzeptiert nur zehn boolesche Antworten", () => {
  assert.throws(() => calculateScores([]), TypeError);
  assert.throws(() => calculateScores(Array(10).fill("ja")), TypeError);
  assert.throws(() => calculateResult(Array(9).fill(true)), TypeError);
});

test("unterschiedliche Antworten erreichen alle drei Geschenke", () => {
  assert.equal(calculateResult(Array(10).fill(true)), "klangfarbe");
  assert.equal(calculateResult(Array(10).fill(false)), "kochkurs");

  const concertAnswers = [true, false, false, false, false, false, true, false, true, false];
  assert.equal(calculateResult(concertAnswers), "konzerte");
  assert.deepEqual(calculateScores(Array(10).fill(true)), {
    konzerte: 8,
    kochkurs: 6,
    klangfarbe: 10
  });
});

test("jede der 1024 Antwortkombinationen liefert ein passendes Ergebnis", () => {
  const reachableResults = new Set();

  for (let mask = 0; mask < 2 ** questions.length; mask += 1) {
    const answers = questions.map((_, index) => Boolean(mask & (1 << index)));
    const scores = calculateScores(answers);
    const result = calculateResult(answers);
    const highestScore = Math.max(...Object.values(scores));

    assert.ok(resultIds.includes(result));
    assert.equal(scores[result], highestScore);
    reachableResults.add(result);
  }

  assert.deepEqual([...reachableResults].sort(), [...resultIds].sort());
});
