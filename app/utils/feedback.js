import { questions, parties } from '../data/questions';

// Category descriptions for better context
const categoryDescriptions = {
  'Public Policy': 'public policy and regulation',
  'Economics': 'economic policy and taxation',
  'Social Services': 'social welfare programs',
  'Healthcare': 'healthcare and medical policy',
  'Education': 'education policy and reform',
  'Civil Rights': 'civil rights and social justice',
  'Environment': 'environmental protection and climate',
  'National Security': 'national security and immigration',
  'Governance': 'government structure and reform'
};

// Topic keywords for generating insights
const topicKeywords = {
  'Public Policy': ['regulation', 'government intervention', 'public policy'],
  'Economics': ['taxation', 'economic policy', 'business regulation', 'wages'],
  'Social Services': ['welfare', 'social programs', 'government assistance', 'basic income'],
  'Healthcare': ['healthcare access', 'medical care', 'health insurance', 'prescription drugs'],
  'Education': ['public education', 'school funding', 'tuition', 'educational access'],
  'Civil Rights': ['individual rights', 'equality', 'social justice', 'discrimination'],
  'Environment': ['climate change', 'renewable energy', 'environmental protection', 'fossil fuels'],
  'National Security': ['immigration', 'border security', 'military', 'gun control'],
  'Governance': ['electoral reform', 'campaign finance', 'government structure', 'term limits']
};

export function generateDetailedFeedback(userResponses, scores, categoryBreakdown) {
  const feedback = {};

  Object.keys(parties).forEach(partyKey => {
    const party = parties[partyKey];
    const score = scores[partyKey];
    
    // Find strongest alignment categories
    const categoryAlignments = [];
    if (categoryBreakdown) {
      Object.entries(categoryBreakdown).forEach(([category, categoryScores]) => {
        const categoryScore = categoryScores[partyKey];
        if (categoryScore >= 60) { // Strong alignment threshold
          categoryAlignments.push({
            category,
            score: categoryScore,
            description: categoryDescriptions[category] || category.toLowerCase()
          });
        }
      });
    }

    // Sort by score
    categoryAlignments.sort((a, b) => b.score - a.score);

    // Find specific questions where user strongly aligns
    const strongAlignments = [];
    const moderateAlignments = [];
    
    questions.forEach(question => {
      const userResponse = userResponses[question.id];
      if (userResponse === undefined) return;

      const partyPosition = question.parties[partyKey];
      const difference = Math.abs(userResponse - partyPosition);
      
      if (difference <= 0.5) { // Very close alignment
        strongAlignments.push({
          statement: question.statement,
          category: question.category,
          userPosition: userResponse,
          partyPosition: partyPosition
        });
      } else if (difference <= 1) { // Moderate alignment
        moderateAlignments.push({
          statement: question.statement,
          category: question.category,
          userPosition: userResponse,
          partyPosition: partyPosition
        });
      }
    });

    // Generate insights based on alignment strength
    const insights = generateInsights(partyKey, categoryAlignments, strongAlignments, score);
    
    feedback[partyKey] = {
      party,
      score,
      insights,
      topCategories: categoryAlignments.slice(0, 3),
      strongAlignments: strongAlignments.slice(0, 3),
      alignmentStrength: getAlignmentStrength(score)
    };
  });

  return feedback;
}

function generateInsights(partyKey, categoryAlignments, strongAlignments, score) {
  const insights = [];
  
  // Overall alignment insight
  if (score >= 75) {
    insights.push({
      type: 'strong',
      text: `Your views show strong alignment with the ${parties[partyKey].name}. Your responses indicate a high degree of agreement with their core principles and policy positions.`
    });
  } else if (score >= 60) {
    insights.push({
      type: 'moderate',
      text: `You show moderate alignment with the ${parties[partyKey].name}. While you don't align on all issues, there are significant areas of agreement in your political philosophy.`
    });
  } else if (score >= 45) {
    insights.push({
      type: 'partial',
      text: `Your alignment with the ${parties[partyKey].name} is partial. You share some common ground, particularly in certain policy areas, but differ on many key issues.`
    });
  } else {
    insights.push({
      type: 'limited',
      text: `Your alignment with the ${parties[partyKey].name} is limited. Your responses suggest fundamental differences in political philosophy and policy preferences.`
    });
  }

  // Category-specific insights
  if (categoryAlignments.length > 0) {
    const topCategory = categoryAlignments[0];
    insights.push({
      type: 'category',
      text: `You align most strongly with ${parties[partyKey].name} on ${topCategory.description}, where you show ${topCategory.score}% agreement. This suggests shared values in how ${getCategoryContext(topCategory.category)} should be approached.`
    });

    if (categoryAlignments.length >= 2) {
      const secondCategory = categoryAlignments[1];
      insights.push({
        type: 'category',
        text: `Additionally, you show ${secondCategory.score}% alignment on ${secondCategory.description}, indicating common ground in ${getCategoryContext(secondCategory.category)}.`
      });
    }
  }

  // Specific issue insights
  if (strongAlignments.length > 0) {
    const topAlignment = strongAlignments[0];
    const positionDescription = getPositionDescription(topAlignment.userPosition);
    
    insights.push({
      type: 'specific',
      text: `Your ${positionDescription} stance on issues like "${topAlignment.statement.substring(0, 60)}..." closely matches ${parties[partyKey].name}'s position, demonstrating alignment on ${topAlignment.category.toLowerCase()} matters.`
    });
  }

  // Generate summary insight
  if (score >= 70 && categoryAlignments.length >= 2) {
    insights.push({
      type: 'summary',
      text: `Overall, your political values align with ${parties[partyKey].name} across multiple key areas, suggesting a strong philosophical compatibility despite potential differences on specific policies.`
    });
  } else if (score < 50) {
    insights.push({
      type: 'summary',
      text: `While your alignment with ${parties[partyKey].name} is lower, this doesn't necessarily mean complete disagreement—political alignment is complex and can vary significantly across different policy areas.`
    });
  }

  return insights;
}

function getAlignmentStrength(score) {
  if (score >= 75) return 'strong';
  if (score >= 60) return 'moderate';
  if (score >= 45) return 'partial';
  return 'limited';
}

function getPositionDescription(position) {
  if (position >= 1.5) return 'strongly supportive';
  if (position >= 0.5) return 'supportive';
  if (position <= -1.5) return 'strongly opposed';
  if (position <= -0.5) return 'opposed';
  return 'neutral';
}

function getCategoryContext(category) {
  const contexts = {
    'Public Policy': 'regulatory and policy matters',
    'Economics': 'economic and fiscal policies',
    'Social Services': 'social welfare and assistance programs',
    'Healthcare': 'healthcare and medical policy',
    'Education': 'educational systems and access',
    'Civil Rights': 'civil liberties and social equality',
    'Environment': 'environmental protection and sustainability',
    'National Security': 'security and immigration policies',
    'Governance': 'government structure and democratic processes'
  };
  return contexts[category] || category.toLowerCase();
}

export function generateTopMatchFeedback(feedback, topPartyKey) {
  const topMatch = feedback[topPartyKey];
  if (!topMatch) return null;

  const insights = topMatch.insights;
  const summaryInsight = insights.find(i => i.type === 'summary') || insights[0];
  const categoryInsights = insights.filter(i => i.type === 'category');
  const specificInsights = insights.filter(i => i.type === 'specific');

  return {
    summary: summaryInsight?.text || `Your views align most closely with the ${topMatch.party.name}, with ${topMatch.score}% agreement across all questions.`,
    categories: categoryInsights.map(i => i.text),
    specifics: specificInsights.map(i => i.text),
    allInsights: insights
  };
}

