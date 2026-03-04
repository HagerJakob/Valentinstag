import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QuizCard } from '../components/QuizCard';
import { AnswerButton } from '../components/AnswerButton';
import { ProgressIndicator } from '../components/ProgressIndicator';
import { QUIZ_QUESTIONS } from '../data/quizData';

/**
 * Quiz Page - Sauberes, modernes Quiz-Design
 */
export const Quiz: React.FC = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const question = QUIZ_QUESTIONS[currentQuestion];
  const isLastQuestion = currentQuestion === QUIZ_QUESTIONS.length - 1;

  const handleSelectOption = (optionIndex: number) => {
    setSelectedOption(optionIndex);
  };

  const handleNext = () => {
    if (selectedOption === null) return;

    const newAnswers = [...selectedAnswers, selectedOption];
    setSelectedAnswers(newAnswers);

    if (isLastQuestion) {
      const correctCount = newAnswers.reduce((count, answer, index) => {
        return answer === QUIZ_QUESTIONS[index].correctAnswer ? count + 1 : count;
      }, 0);

      navigate('/result', {
        state: {
          score: correctCount,
          total: QUIZ_QUESTIONS.length,
        },
      });
    } else {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedOption(selectedAnswers[currentQuestion - 1]);
      setSelectedAnswers(selectedAnswers.slice(0, -1));
    }
  };

  return (
    <div className="min-h-screen bg-transparent flex items-center justify-center p-4 py-12">
      <div className="w-full max-w-3xl">
        {/* Title */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-2">
            Quiz
          </h1>
          <p className="text-gray-600 text-base md:text-lg">Wie gut kennst du mich?</p>
        </div>

        <QuizCard>
          <div className="space-y-8">
            {/* Progress (Mini-Widgets statt Balken) */}
            <ProgressIndicator current={currentQuestion + 1} total={QUIZ_QUESTIONS.length} />

            {/* Question (Animation bei Wechsel) */}
            <div key={currentQuestion} className="animate-slide-up">
              <h2 className="text-center text-2xl md:text-3xl font-semibold text-gray-900 leading-relaxed px-2">
                {question.question}
              </h2>
              <p className="text-center text-gray-500 mt-3">Wähle einfach das, was sich richtig anfühlt.</p>
            </div>

            {/* Answers (Cards, kein Radio-Look) */}
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <AnswerButton
                  key={index}
                  text={option}
                  index={index}
                  isSelected={selectedOption === index}
                  onClick={() => handleSelectOption(index)}
                />
              ))}
            </div>

            {/* Primary CTA */}
            <div className="pt-2">
              <button
                onClick={handleNext}
                disabled={selectedOption === null}
                className={`
                  w-full py-4 px-6 rounded-2xl font-semibold text-lg
                  transition-all duration-300
                  ${
                    selectedOption === null
                      ? 'bg-white/60 text-gray-400 cursor-not-allowed shadow-sm shadow-black/5 ring-1 ring-black/5'
                      : 'bg-rose-500 text-white shadow-md shadow-black/10 hover:shadow-lg hover:shadow-black/15 hover:-translate-y-px active:translate-y-0'
                  }
                `}
              >
                {isLastQuestion ? 'Ergebnis ansehen ✨' : 'Weiter →'}
              </button>

              {/* Secondary */}
              {currentQuestion > 0 && (
                <div className="mt-4 flex justify-center">
                  <button
                    onClick={handlePrevious}
                    className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-rose-600 transition-colors"
                  >
                    ← Zurück
                  </button>
                </div>
              )}
            </div>
          </div>
        </QuizCard>
      </div>
    </div>
  );
};


