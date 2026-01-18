'use client';

import { useState } from 'react';
import { questions } from '../data/questions';
import styles from './Questionnaire.module.css';

const RESPONSE_VALUES = {
  'strongly-disagree': -2,
  'disagree': -1,
  'neutral': 0,
  'agree': 1,
  'strongly-agree': 2
};

export default function Questionnaire({ onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState({});

  const handleResponse = (value) => {
    const newResponses = {
      ...responses,
      [questions[currentQuestion].id]: value
    };
    setResponses(newResponses);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      onComplete(newResponses);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const question = questions[currentQuestion];
  const currentResponse = responses[question.id];

  return (
    <div className={styles.container}>
      <div className={styles.progressBar}>
        <div 
          className={styles.progressFill} 
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className={styles.progressText}>
        Question {currentQuestion + 1} of {questions.length}
      </div>

      <div className={styles.questionCard}>
        <div className={styles.category}>{question.category}</div>
        <h2 className={styles.statement}>{question.statement}</h2>

        <div className={styles.responses}>
          {Object.entries(RESPONSE_VALUES).map(([key, value]) => (
            <button
              key={key}
              className={`${styles.responseButton} ${
                currentResponse === value ? styles.selected : ''
              }`}
              onClick={() => handleResponse(value)}
            >
              <span className={styles.responseLabel}>
                {key.split('-').map(word => 
                  word.charAt(0).toUpperCase() + word.slice(1)
                ).join(' ')}
              </span>
            </button>
          ))}
        </div>

        <div className={styles.navigation}>
          <button
            className={styles.navButton}
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
          >
            ← Previous
          </button>
          <div className={styles.questionCounter}>
            {currentQuestion + 1} / {questions.length}
          </div>
        </div>
      </div>
    </div>
  );
}

