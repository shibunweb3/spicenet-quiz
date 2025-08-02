'use client';

import { useState, useEffect } from 'react';
import { questions } from '../questions';

export default function QuizApp() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [done, setDone] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [attempted, setAttempted] = useState(Array(questions.length).fill(false));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev === 1) {
          clearInterval(timer);
          handleNext();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [index]);

  useEffect(() => {
    const block = e => e.preventDefault();
    document.addEventListener('contextmenu', block);
    document.addEventListener('copy', block);
    document.addEventListener('cut', block);
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && ['c', 'x', 'u'].includes(e.key.toLowerCase())) {
        e.preventDefault();
      }
    });
  }, []);

  const handleSelect = opt => {
    if (!attempted[index]) {
      setSelected(opt);
      const updated = [...attempted];
      updated[index] = true;
      setAttempted(updated);
      if (opt === questions[index].answer) {
        setScore(score + 1);
      }
    }
  };

  const handleNext = () => {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setSelected(null);
      setTimeLeft(30);
    } else {
      setDone(true);
    }
  };

  if (done) {
    return (
      <div style={{ padding: 30 }}>
        <h2>Quiz Complete!</h2>
        <p>Your Score: {score} / {questions.length}</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 30, maxWidth: 800, userSelect: 'none' }}>
      <h3>Q{index + 1}. {questions[index].question}</h3>
      <p style={{ fontWeight: 'bold', color: 'red' }}>Time Left: {timeLeft}s</p>
      {questions[index].options.map((opt, i) => (
        <button
          key={i}
          onClick={() => handleSelect(opt.charAt(0))}
          disabled={attempted[index]}
          style={{
            display: 'block',
            margin: '10px 0',
            padding: '10px',
            backgroundColor: selected === opt.charAt(0) ? '#d0f0c0' : '#eee',
            border: '1px solid #ccc',
            cursor: attempted[index] ? 'not-allowed' : 'pointer',
            width: '100%',
            textAlign: 'left'
          }}
        >
          {opt}
        </button>
      ))}
      {attempted[index] && <button onClick={handleNext} style={{ marginTop: 20 }}>Next</button>}
    </div>
  );
}
