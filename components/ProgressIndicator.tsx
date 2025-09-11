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
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-medium text-gray-600">
          Progress: {currentQuestion + 1}/{totalQuestions}
        </span>
        <span className="text-sm text-gray-500">
          {answeredQuestions}/{totalQuestions} answered
        </span>
      </div>

      {/* Progress Bar Container */}
      <div className="relative px-3 sm:px-4">
        {/* Background Bar */}
        <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden shadow-inner">
          {/* Progress Fill (Green) */}
          <motion.div
            className="h-full bg-green-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          />
        </div>

        {/* Question Position Markers - Using flexbox for proper spacing */}
        <div className="absolute top-0 left-3 right-3 sm:left-4 sm:right-4 h-4 flex items-center justify-between">
          {Array.from({ length: totalQuestions }, (_, index) => {
            const isAnswered = index < answeredQuestions;
            const isCurrent = index === currentQuestion;
            
            return (
              <motion.div
                key={index}
                initial={{ scale: 0.8, opacity: 0.5 }}
                animate={{
                  scale: isCurrent ? 1.2 : 1,
                  opacity: 1
                }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center flex-shrink-0"
              >
                <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all duration-200 ${
                  isAnswered
                    ? 'bg-green-600 border-green-600 text-white shadow-md'
                    : isCurrent
                    ? 'bg-green-500 border-green-500 text-white shadow-md'
                    : 'bg-white border-gray-300 text-gray-500 shadow-sm'
                }`}>
                  {index + 1}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 sm:gap-6 text-xs text-gray-500 mt-6">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-green-600 rounded-full"></div>
          <span className="hidden sm:inline">Completed</span>
          <span className="sm:hidden">Done</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span>Current</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
          <span className="hidden sm:inline">Pending</span>
          <span className="sm:hidden">Todo</span>
        </div>
      </div>
    </div>
  );
}
