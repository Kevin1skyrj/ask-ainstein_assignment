'use client';

import { motion } from 'framer-motion';
import { Question } from '../data/questions';

interface QuestionCardProps {
  question: Question;
  selectedOption: number | null;
  onOptionSelect: (optionIndex: number) => void;
  questionNumber: number;
  totalQuestions: number;
}

export default function QuestionCard({
  question,
  selectedOption,
  onOptionSelect,
  questionNumber,
  totalQuestions
}: QuestionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-2xl mx-auto"
    >
      {/* Question Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-gray-500">
            Question {questionNumber} of {totalQuestions}
          </span>
          <span className={`text-xs px-3 py-1 rounded-full font-medium ${
            question.difficulty === 'Easy' 
              ? 'bg-green-100 text-green-700'
              : question.difficulty === 'Medium'
              ? 'bg-yellow-100 text-yellow-700'
              : 'bg-red-100 text-red-700'
          }`}>
            {question.difficulty} • {question.points} pts
          </span>
        </div>
        <h2 className="text-xl font-semibold text-gray-900 leading-relaxed">
          {question.question}
        </h2>
      </div>

      {/* Options */}
      <div className="space-y-4">
        {question.options.map((option, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onOptionSelect(index)}
            className={`w-full min-h-[52px] p-4 text-left rounded-xl border-2 transition-all duration-200 focus:outline-none ${
              selectedOption === index
                ? 'border-blue-500 bg-blue-50 text-blue-900 shadow-lg ring-2 ring-blue-200'
                : 'border-gray-200 bg-white text-gray-700 hover:border-blue-300 hover:shadow-md hover:bg-gray-50'
            }`}
            aria-label={`Option ${index + 1}: ${option}`}
          >
            <div className="flex items-center">
              <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-all duration-200 ${
                selectedOption === index
                  ? 'border-blue-500 bg-blue-500 shadow-md'
                  : 'border-gray-300 hover:border-blue-300'
              }`}>
                {selectedOption === index && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-3 h-3 bg-white rounded-full"
                  />
                )}
              </div>
              <span className="font-medium text-base">{option}</span>
            </div>
          </motion.button>
          
        ))}
      </div>
    </motion.div>
  );
}
