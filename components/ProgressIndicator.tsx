'use client';

import { motion } from 'framer-motion';

interface ProgressIndicatorProps {
  currentQuestion: number;
  totalQuestions: number;
  answeredQuestions: number;
}

export default function ProgressIndicator({
  currentQuestion,
  totalQuestions,
  answeredQuestions
}: ProgressIndicatorProps) {
  const progressPercentage = ((currentQuestion + 1) / totalQuestions) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto mb-8 px-4 sm:px-0">
      {/* Progress Text */}
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm font-semibold text-gray-700">
          Question {currentQuestion + 1} of {totalQuestions}
        </span>
        <span className="text-sm font-medium text-blue-600">
          {answeredQuestions}/{totalQuestions} answered
        </span>
      </div>

      {/* Progress Bar Container */}
      <div className="relative px-3 sm:px-4">
        {/* Background Bar */}
        <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden shadow-inner">
          {/* Current Position Progress (Blue) */}
          <motion.div
            className="h-full bg-blue-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>

        {/* Question Position Markers */}
        <div className="absolute top-0 left-3 right-3 sm:left-4 sm:right-4 h-4 flex items-center justify-between">
          {Array.from({ length: totalQuestions }, (_, index) => {
            const isAnswered = index < answeredQuestions;
            const isCurrent = index === currentQuestion;
            
            return (
              <motion.div
                key={index}
                initial={{ scale: 0.7, opacity: 0.3 }}
                animate={{
                  scale: isCurrent ? 1.3 : isAnswered ? 1.1 : 1,
                  opacity: 1
                }}
                transition={{ 
                  duration: 0.3, 
                  type: 'spring',
                  stiffness: 200,
                  damping: 15
                }}
                className="flex items-center justify-center flex-shrink-0"
              >
                <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                  isAnswered
                    ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg ring-2 ring-emerald-200'
                    : isCurrent
                    ? 'bg-blue-500 border-blue-500 text-white shadow-lg ring-2 ring-blue-200 animate-pulse'
                    : 'bg-white border-gray-300 text-gray-400 shadow-sm hover:border-gray-400'
                }`}>
                  {isAnswered ? (
                    <motion.svg
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1 }}
                      className="w-3 h-3"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </motion.svg>
                  ) : (
                    index + 1
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Enhanced Legend with better spacing */}
      <div className="flex items-center justify-center gap-6 sm:gap-8 text-xs mt-6 bg-gray-50 rounded-lg py-3 px-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-emerald-500 rounded-full shadow-sm"></div>
          <span className="font-medium text-gray-600">Answered</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full shadow-sm animate-pulse"></div>
          <span className="font-medium text-gray-600">Current</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gray-300 rounded-full shadow-sm"></div>
          <span className="font-medium text-gray-600">Pending</span>
        </div>
      </div>
    </div>
  );
}
