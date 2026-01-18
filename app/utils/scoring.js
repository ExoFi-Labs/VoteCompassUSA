import { questions, parties } from '../data/questions';

export function calculateScores(userResponses) {
  const partyScores = {
    democratic: 0,
    republican: 0,
    libertarian: 0,
    green: 0
  };

  // Calculate similarity score for each party
  questions.forEach(question => {
    const userResponse = userResponses[question.id];
    if (userResponse === undefined) return;

    Object.keys(parties).forEach(partyKey => {
      const partyPosition = question.parties[partyKey];
      // Calculate similarity: closer responses = higher score
      // Maximum difference is 4 (e.g., -2 vs +2), so we normalize
      const difference = Math.abs(userResponse - partyPosition);
      const similarity = 1 - (difference / 4); // 0 to 1 scale
      partyScores[partyKey] += similarity;
    });
  });

  // Normalize scores to percentages (0-100)
  const maxPossibleScore = questions.length; // If all answers matched perfectly
  const percentages = {};

  Object.keys(partyScores).forEach(partyKey => {
    percentages[partyKey] = Math.round((partyScores[partyKey] / maxPossibleScore) * 100);
  });

  return percentages;
}

export function getTopMatch(percentages) {
  let topParty = null;
  let topScore = -1;

  Object.entries(percentages).forEach(([partyKey, score]) => {
    if (score > topScore) {
      topScore = score;
      topParty = partyKey;
    }
  });

  return { party: topParty, score: topScore };
}

export function getCategoryBreakdown(userResponses) {
  const categories = {};
  
  questions.forEach(question => {
    const userResponse = userResponses[question.id];
    if (userResponse === undefined) return;

    if (!categories[question.category]) {
      categories[question.category] = {
        questions: 0,
        totalScore: 0,
        partyScores: {
          democratic: 0,
          republican: 0,
          libertarian: 0,
          green: 0
        }
      };
    }

    categories[question.category].questions++;
    categories[question.category].totalScore += userResponse;

    Object.keys(parties).forEach(partyKey => {
      const partyPosition = question.parties[partyKey];
      const difference = Math.abs(userResponse - partyPosition);
      const similarity = 1 - (difference / 4);
      categories[question.category].partyScores[partyKey] += similarity;
    });
  });

  // Convert to percentages
  const breakdown = {};
  Object.entries(categories).forEach(([category, data]) => {
    breakdown[category] = {};
    Object.keys(parties).forEach(partyKey => {
      breakdown[category][partyKey] = Math.round(
        (data.partyScores[partyKey] / data.questions) * 100
      );
    });
  });

  return breakdown;
}

