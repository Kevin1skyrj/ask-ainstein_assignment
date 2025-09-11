'use client';

import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Send, AlertCircle } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  currentQuestion: number;
  totalQuestions: number;
  canGoNext: boolean;
  canGoPrevious: boolean;
  allQuestionsAnswered: boolean;
  onNext: () => void;
  onPrevious: () => void;
  onSubmit: () => void;
}

export default function Navigation({
  currentQuestion,
  totalQuestions,
  canGoNext,
  canGoPrevious,
  allQuestionsAnswered,
  onNext,
  onPrevious,
  onSubmit
}: NavigationProps) {
  const [showSubmitError, setShowSubmitError] = useState(false);

  const handleSubmitClick = () => {
    if (!allQuestionsAnswered) {
      setShowSubmitError(true);
      setTimeout(() => setShowSubmitError(false), 3000);
      return;
    }
    onSubmit();
  };

  const isLastQuestion = currentQuestion === totalQuestions - 1;

  return (
    <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4 mt-8">
      <div className="w-full max-w-2xl mx-auto">
        {/* Error Message */}
        {showSubmitError && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 shake"
          >
            <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
            <span className="text-sm text-red-700">
              Please answer all questions before submitting.
            </span>
          </motion.div>
        )}

        <div className="flex items-center justify-between gap-4">
          {/* Previous Button */}
          <button
            onClick={onPrevious}
            disabled={!canGoPrevious}
            className={`flex items-center cursor-pointer gap-2 px-4 py-2 rounded-lg font-medium transition-all focus-ring ${
              canGoPrevious
                ? 'text-gray-700 hover:bg-gray-100 border border-gray-300'
                : 'text-gray-400 cursor-not-allowed border border-gray-200'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          {/* Question Dots */}
          <div className="flex items-center gap-2">
            {Array.from({ length: totalQuestions }, (_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentQuestion
                    ? 'bg-blue-500 scale-125'
                    : index < currentQuestion
                    ? 'bg-green-500'
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>

          {/* Next/Submit Button */}
          {isLastQuestion ? (
            <motion.button
              whileHover={allQuestionsAnswered ? { scale: 1.05 } : {}}
              whileTap={allQuestionsAnswered ? { scale: 0.95 } : {}}
              onClick={handleSubmitClick}
              className={`flex items-center cursor-pointer gap-2 px-6 py-2 rounded-lg font-medium transition-all focus-ring ${
                allQuestionsAnswered
                  ? 'bg-green-600 text-white hover:bg-green-700 shadow-md'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <Send className="w-4 h-4" />
              Submit Quiz
            </motion.button>
          ) : (
            <button
              onClick={onNext}
              disabled={!canGoNext}
              className={`flex items-center cursor-pointer gap-2 px-4 py-2 rounded-lg font-medium transition-all focus-ring ${
                canGoNext
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
