'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Play } from 'lucide-react';
import { questions } from '../data/questions';
import { useQuizStore } from '../store/quizStore';
import QuestionCard from './QuestionCard';
import ProgressIndicator from './ProgressIndicator';
import Navigation from './Navigation';
import Results from './Results';

export default function Quiz() {
  const [isStarted, setIsStarted] = useState(false);
  const {
    currentQuestionIndex,
    answers,
    isSubmitted,
    results,
    totalScore,
    maxScore,
    setAnswer,
    nextQuestion,
    previousQuestion,
    submitQuiz,
    resetQuiz
  } = useQuizStore();

  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswer = answers.find(a => a.questionId === currentQuestion?.id);
  const allQuestionsAnswered = answers.length === questions.length;

  const handleStart = () => {
    setIsStarted(true);
  };

  const handleOptionSelect = (optionIndex: number) => {
    if (currentQuestion) {
      setAnswer(currentQuestion.id, optionIndex);
    }
  };

  const handleSubmit = () => {
    submitQuiz(questions);
  };

  const handleRestart = () => {
    resetQuiz();
    setIsStarted(false);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      nextQuestion();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      previousQuestion();
    }
  };

  // Auto-save to localStorage
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (answers.length > 0 && !isSubmitted) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [answers, isSubmitted]);

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="container mx-auto py-8">
          <Results
            questions={questions}
            results={results}
            totalScore={totalScore}
            maxScore={maxScore}
            onRestart={handleRestart}
          />
        </div>
      </div>
    );
  }

  if (!isStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-md mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-24 h-24 mx-auto mb-6 bg-white rounded-full flex items-center justify-center shadow-lg"
          >
            <BookOpen className="w-12 h-12 text-blue-600" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl font-bold text-gray-900 mb-4"
          >
            Welcome to Ainstein Quiz
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-gray-600 mb-8 leading-relaxed"
          >
            Test your knowledge with our interactive quiz! Answer {questions.length} questions 
            and see how well you score. Good luck! 🚀
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="space-y-4"
          >
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Questions:</span>
                  <span className="font-medium ml-2">{questions.length}</span>
                </div>
                <div>
                  <span className="text-gray-500">Total Points:</span>
                  <span className="font-medium ml-2">
                    {questions.reduce((sum, q) => sum + q.points, 0)}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Difficulty:</span>
                  <span className="font-medium ml-2">Mixed</span>
                </div>
                <div>
                  <span className="text-gray-500">Time:</span>
                  <span className="font-medium ml-2">~5 mins</span>
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleStart}
              className="w-full cursor-pointer flex items-center justify-center gap-2 px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-lg focus-ring"
            >
              <Play className="w-5 h-5" />
              Start Quiz
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto py-6 px-4 pb-28">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Ainstein Quiz</h1>
          <p className="text-gray-600">Test your knowledge with our interactive quiz</p>
        </motion.div>

        <ProgressIndicator
          currentQuestion={currentQuestionIndex}
          totalQuestions={questions.length}
          answeredQuestions={answers.length}
        />

        <AnimatePresence mode="wait">
          <QuestionCard
            key={currentQuestion.id}
            question={currentQuestion}
            selectedOption={currentAnswer?.selectedOption ?? null}
            onOptionSelect={handleOptionSelect}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={questions.length}
          />
        </AnimatePresence>
      </div>

      <Navigation
        currentQuestion={currentQuestionIndex}
        totalQuestions={questions.length}
        canGoNext={currentQuestionIndex < questions.length - 1}
        canGoPrevious={currentQuestionIndex > 0}
        allQuestionsAnswered={allQuestionsAnswered}
        onNext={handleNext}
        onPrevious={handlePrevious}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
