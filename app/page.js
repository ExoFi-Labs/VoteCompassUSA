'use client';

import { useState } from 'react';
import Questionnaire from './components/Questionnaire';
import Results from './components/Results';
import { calculateScores, getCategoryBreakdown } from './utils/scoring';
import { generateDetailedFeedback } from './utils/feedback';
import styles from './page.module.css';

export default function Home() {
  const [responses, setResponses] = useState(null);
  const [scores, setScores] = useState(null);
  const [categoryBreakdown, setCategoryBreakdown] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const handleComplete = (userResponses) => {
    setResponses(userResponses);
    const calculatedScores = calculateScores(userResponses);
    const breakdown = getCategoryBreakdown(userResponses);
    const feedback = generateDetailedFeedback(userResponses, calculatedScores, breakdown);
    setScores(calculatedScores);
    setCategoryBreakdown(breakdown);
    setFeedback(feedback);
  };

  if (scores) {
    return <Results scores={scores} categoryBreakdown={categoryBreakdown} feedback={feedback} />;
  }

  if (responses !== null) {
    return <Questionnaire onComplete={handleComplete} />;
  }

  return (
    <div className={styles.container}>
      <div className={styles.intro}>
        <h1 className={styles.title}>VoteCompass USA</h1>
        <p className={styles.subtitle}>
          Discover which major U.S. political party your views align with most closely.
          Answer 40 questions about your political beliefs and get your personalized alignment results.
        </p>
        <div className={styles.features}>
          <div className={styles.feature}>
            <span className={styles.featureIcon}>📊</span>
            <span>40 comprehensive questions</span>
          </div>
          <div className={styles.feature}>
            <span className={styles.featureIcon}>🎯</span>
            <span>Compare with major parties</span>
          </div>
          <div className={styles.feature}>
            <span className={styles.featureIcon}>📈</span>
            <span>Detailed breakdown by topic</span>
          </div>
        </div>
        <div className={styles.startSection}>
          <p className={styles.startText}>
            This assessment will take approximately 5-10 minutes to complete.
            You can go back to previous questions at any time.
          </p>
          <button
            className={styles.startButton}
            onClick={() => setResponses({})}
          >
            Begin Assessment
          </button>
        </div>
      </div>
    </div>
  );
}
