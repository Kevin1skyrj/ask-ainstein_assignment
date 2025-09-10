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
    <div className="w-full max-w-2xl mx-auto mb-8">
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
      <div className="relative">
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

        {/* Question Position Markers - Centered on the bar */}
        <div className="absolute top-0 left-0 w-full h-4 flex items-center">
          {Array.from({ length: totalQuestions }, (_, index) => {
            const isAnswered = index < answeredQuestions;
            const isCurrent = index === currentQuestion;
            const leftPosition = (index / (totalQuestions - 1)) * 100;
            
            return (
              <motion.div
                key={index}
                initial={{ scale: 0.8, opacity: 0.5 }}
                animate={{
                  scale: isCurrent ? 1.2 : 1,
                  opacity: 1
                }}
                transition={{ duration: 0.2 }}
                className="absolute flex items-center justify-center"
                style={{ 
                  left: index === 0 ? '0%' : index === totalQuestions - 1 ? '100%' : `${leftPosition}%`, 
                  transform: index === 0 ? 'translateX(0%)' : index === totalQuestions - 1 ? 'translateX(-100%)' : 'translateX(-50%)'
                }}
              >
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all duration-200 ${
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
      <div className="flex items-center justify-center gap-6 text-xs text-gray-500 mt-6">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-green-600 rounded-full"></div>
          <span>Completed</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span>Current</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
          <span>Pending</span>
        </div>
      </div>
    </div>
  );
}
