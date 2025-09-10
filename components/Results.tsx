'use client';

import { motion } from 'framer-motion';
import { CheckCircle, XCircle, RotateCcw, Trophy } from 'lucide-react';
import { Question } from '../data/questions';
import { QuizResult } from '../store/quizStore';

interface ResultsProps {
  questions: Question[];
  results: QuizResult[];
  totalScore: number;
  maxScore: number;
  onRestart: () => void;
}

export default function Results({
  questions,
  results,
  totalScore,
  maxScore,
  onRestart
}: ResultsProps) {
  const percentage = Math.round((totalScore / maxScore) * 100);
  const correctAnswers = results.filter(r => r.isCorrect).length;

  const getScoreColor = () => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = () => {
    if (percentage >= 80) return 'bg-green-50 border-green-200';
    if (percentage >= 60) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-2xl mx-auto"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="w-20 h-20 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center"
        >
          <Trophy className="w-10 h-10 text-blue-600" />
        </motion.div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Quiz Complete!</h1>
        <p className="text-gray-600">Here are your results</p>
      </div>

      {/* Score Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className={`p-6 rounded-xl border-2 mb-8 ${getScoreBgColor()}`}
      >
        <div className="text-center">
          <div className={`text-4xl font-bold ${getScoreColor()} mb-2`}>
            {percentage}%
          </div>
          <div className="text-lg text-gray-700 mb-1">
            {correctAnswers} out of {questions.length} correct
          </div>
          <div className="text-sm text-gray-600">
            {totalScore} / {maxScore} points earned
          </div>
        </div>
      </motion.div>

      {/* Detailed Results */}
      <div className="space-y-4 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Question Breakdown</h2>
        {questions.map((question, index) => {
          const result = results.find(r => r.questionId === question.id);
          if (!result) return null;

          return (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="p-4 bg-white rounded-lg border border-gray-200 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">
                  {result.isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-500" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-medium text-gray-900">
                      Question {index + 1}
                    </h3>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      result.isCorrect 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {result.isCorrect ? `+${question.points} pts` : '0 pts'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mb-3">{question.question}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">Your answer:</span>
                      <span className={`text-sm px-2 py-1 rounded ${
                        result.isCorrect 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {question.options[result.selectedOption]}
                      </span>
                    </div>
                    {!result.isCorrect && (
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">Correct answer:</span>
                        <span className="text-sm px-2 py-1 rounded bg-green-100 text-green-800">
                          {question.options[result.correctOption]}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-3 p-3 bg-gray-50 rounded text-sm text-gray-700">
                    <strong>Explanation:</strong> {question.explanation}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Restart Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-center"
      >
        <button
          onClick={onRestart}
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors focus-ring"
        >
          <RotateCcw className="w-4 h-4" />
          Take Quiz Again
        </button>
      </motion.div>
    </motion.div>
  );
}
