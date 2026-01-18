'use client';

import { parties } from '../data/questions';
import { generateTopMatchFeedback } from '../utils/feedback';
import styles from './Results.module.css';

export default function Results({ scores, categoryBreakdown, feedback }) {
  const sortedParties = Object.entries(scores)
    .map(([key, score]) => ({
      key,
      ...parties[key],
      score,
      feedback: feedback?.[key]
    }))
    .sort((a, b) => b.score - a.score);

  const topMatch = sortedParties[0];
  const topMatchFeedback = feedback ? generateTopMatchFeedback(feedback, topMatch.key) : null;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Your Political Alignment</h1>
        <p className={styles.subtitle}>
          Based on your responses, here's how your views align with major U.S. political parties
        </p>
      </div>

      <div className={styles.topMatch}>
        <div className={styles.topMatchCard} style={{ borderColor: topMatch.color }}>
          <div className={styles.topMatchBadge} style={{ backgroundColor: topMatch.color }}>
            Top Match
          </div>
          <h2 className={styles.topMatchName}>{topMatch.name}</h2>
          <div className={styles.topMatchScore} style={{ color: topMatch.color }}>
            {topMatch.score}% Alignment
          </div>
          <p className={styles.topMatchDescription}>{topMatch.description}</p>
          
          {topMatchFeedback && (
            <div className={styles.topMatchInsights}>
              <h3 className={styles.insightsTitle}>Why You Align</h3>
              <div className={styles.insightsContent}>
                {topMatchFeedback.allInsights.slice(0, 3).map((insight, index) => (
                  <div key={index} className={styles.insightItem}>
                    <div className={styles.insightIcon}>💡</div>
                    <p className={styles.insightText}>{insight.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className={styles.allParties}>
        <h3 className={styles.sectionTitle}>Alignment with All Parties</h3>
        <div className={styles.partyList}>
          {sortedParties.map((party) => (
            <div key={party.key} className={styles.partyCard}>
              <div className={styles.partyCardHeader}>
                <div className={styles.partyHeader}>
                  <div className={styles.partyName}>{party.name}</div>
                  <div className={styles.partyPercentage} style={{ color: party.color }}>
                    {party.score}%
                  </div>
                </div>
                <div className={styles.barContainer}>
                  <div
                    className={styles.barFill}
                    style={{
                      width: `${party.score}%`,
                      backgroundColor: party.color
                    }}
                  />
                </div>
              </div>
              
              {party.feedback && party.feedback.insights && (
                <div className={styles.partyFeedback}>
                  <div className={styles.feedbackContent}>
                    {party.feedback.insights.slice(0, 2).map((insight, index) => (
                      <p key={index} className={styles.feedbackText}>
                        {insight.text}
                      </p>
                    ))}
                  </div>
                  {party.feedback.topCategories && party.feedback.topCategories.length > 0 && (
                    <div className={styles.topCategories}>
                      <span className={styles.topCategoriesLabel}>Strongest alignment in:</span>
                      <div className={styles.topCategoriesList}>
                        {party.feedback.topCategories.map((cat, index) => (
                          <span key={index} className={styles.categoryTag}>
                            {cat.category}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {categoryBreakdown && (
        <div className={styles.categoryBreakdown}>
          <h3 className={styles.sectionTitle}>Breakdown by Topic</h3>
          <div className={styles.categoriesGrid}>
            {Object.entries(categoryBreakdown).map(([category, categoryScores]) => {
              const topCategoryParty = Object.entries(categoryScores)
                .sort(([, a], [, b]) => b - a)[0];
              
              return (
                <div key={category} className={styles.categoryCard}>
                  <h4 className={styles.categoryName}>{category}</h4>
                  <div className={styles.categoryScores}>
                    {Object.entries(categoryScores)
                      .sort(([, a], [, b]) => b - a)
                      .map(([partyKey, score]) => (
                        <div key={partyKey} className={styles.categoryScoreItem}>
                          <div className={styles.categoryScoreLabel}>
                            <span
                              className={styles.categoryScoreDot}
                              style={{ backgroundColor: parties[partyKey].color }}
                            />
                            {parties[partyKey].name}
                          </div>
                          <div className={styles.categoryScoreValue}>{score}%</div>
                        </div>
                      ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className={styles.actions}>
        <button
          className={styles.restartButton}
          onClick={() => window.location.reload()}
        >
          Retake Assessment
        </button>
      </div>
    </div>
  );
}

