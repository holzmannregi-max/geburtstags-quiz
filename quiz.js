const BirthdayQuiz = (() => {
  const questions = [
    {
      text: "Würdest du an deinem Geburtstag lieber Livemusik hören als selbst zu kochen?",
      yes: { konzerte: 2, klangfarbe: 1 },
      no: { kochkurs: 2 }
    },
    {
      text: "Probiert ihr zu zweit gern neue Rezepte aus?",
      yes: { kochkurs: 2 },
      no: { konzerte: 1, klangfarbe: 1 }
    },
    {
      text: "Reizt dich ein außergewöhnliches Klangerlebnis mehr als ein klassisches Konzert?",
      yes: { klangfarbe: 2 },
      no: { konzerte: 2 }
    },
    {
      text: "Wäre ein gemeinsamer Kochkurs für euch ein romantisches Date?",
      yes: { kochkurs: 2 },
      no: { konzerte: 1, klangfarbe: 1 }
    },
    {
      text: "Würdest du für ein besonderes Klangerlebnis auch nach Wien reisen?",
      yes: { klangfarbe: 2, konzerte: 1 },
      no: { kochkurs: 1 }
    },
    {
      text: "Steht bei einem Geschenk für dich der gemeinsame Genuss im Vordergrund?",
      yes: { kochkurs: 2 },
      no: { konzerte: 1, klangfarbe: 1 }
    },
    {
      text: "Würdest du lieber einem Liveact zuhören als selbst etwas zu lernen?",
      yes: { konzerte: 2, klangfarbe: 1 },
      no: { kochkurs: 2 }
    },
    {
      text: "Klingt es verlockend, unbekannte Klänge und kreative Soundwelten zu entdecken?",
      yes: { klangfarbe: 2 },
      no: { konzerte: 1, kochkurs: 1 }
    },
    {
      text: "Wärst du für einen Gutschein eher im Konzertsaal als in der Küche?",
      yes: { konzerte: 2 },
      no: { kochkurs: 2, klangfarbe: 1 }
    },
    {
      text: "Soll dein Geburtstagsgeschenk vor allem überraschen und nicht alltäglich sein?",
      yes: { klangfarbe: 2, konzerte: 1 },
      no: { kochkurs: 2 }
    }
  ];

  const results = {
    konzerte: {
      icon: "🎶",
      title: "Gutschein für Konzerte",
      description: "Livemusik, gute Stimmung und ein Abend, der noch lange nachklingt: Dieser Gutschein ist wie gemacht für alle, die gemeinsam gern Konzerte erleben."
    },
    kochkurs: {
      icon: "🍳",
      title: "Gutschein für einen Paarkochkurs",
      description: "Gemeinsam schnippeln, kochen und genießen: Ein Paarkochkurs macht aus dem Geburtstag ein romantisches Erlebnis zu zweit."
    },
    klangfarbe: {
      icon: "🎵",
      title: "Gutschein für Klangfarbe Wien",
      description: "Ein besonderes Klangerlebnis in Wien für alle, die gern Neues entdecken und sich von ungewöhnlichen Klängen überraschen lassen."
    }
  };

  const resultOrder = Object.keys(results);

  function validateAnswers(answers) {
    if (!Array.isArray(answers) || answers.length !== questions.length || answers.some((answer) => typeof answer !== "boolean")) {
      throw new TypeError("Es werden genau zehn Ja/Nein-Antworten benötigt.");
    }
  }

  function calculateScores(answers) {
    validateAnswers(answers);
    const scores = Object.fromEntries(resultOrder.map((id) => [id, 0]));

    answers.forEach((answer, index) => {
      const points = questions[index][answer ? "yes" : "no"];
      Object.entries(points).forEach(([id, value]) => {
        scores[id] += value;
      });
    });

    return scores;
  }

  function calculateResult(answers) {
    const scores = calculateScores(answers);
    const highestScore = Math.max(...Object.values(scores));
    const leaders = resultOrder.filter((id) => scores[id] === highestScore);

    if (leaders.length === 1) {
      return leaders[0];
    }

    for (let index = answers.length - 1; index >= 0; index -= 1) {
      const points = questions[index][answers[index] ? "yes" : "no"];
      const highestPoints = Math.max(...leaders.map((id) => points[id] || 0));
      if (highestPoints === 0) {
        continue;
      }
      const best = leaders.filter((id) => (points[id] || 0) === highestPoints);
      if (best.length === 1) {
        return best[0];
      }
    }

    return leaders[0];
  }

  return { questions, results, calculateScores, calculateResult };
})();

if (typeof module !== "undefined" && module.exports) {
  module.exports = BirthdayQuiz;
}
