import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Question } from '../data/questions';

export interface UserAnswer {
  questionId: string;
  selectedOption: number;
}

export interface QuizResult {
  questionId: string;
  isCorrect: boolean;
  selectedOption: number;
  correctOption: number;
  points: number;
}

interface QuizState {
  currentQuestionIndex: number;
  answers: UserAnswer[];
  isSubmitted: boolean;
  results: QuizResult[];
  totalScore: number;
  maxScore: number;
  
  // Actions
  setAnswer: (questionId: string, selectedOption: number) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  submitQuiz: (questions: Question[]) => void;
  resetQuiz: () => void;
  goToQuestion: (index: number) => void;
}

export const useQuizStore = create<QuizState>()(
  persist(
    (set, get) => ({
      currentQuestionIndex: 0,
      answers: [],
      isSubmitted: false,
      results: [],
      totalScore: 0,
      maxScore: 0,

      setAnswer: (questionId: string, selectedOption: number) => {
        set((state) => {
          const existingAnswerIndex = state.answers.findIndex(
            (answer) => answer.questionId === questionId
          );
          
          if (existingAnswerIndex >= 0) {
            // Update existing answer
            const newAnswers = [...state.answers];
            newAnswers[existingAnswerIndex] = { questionId, selectedOption };
            return { answers: newAnswers };
          } else {
            // Add new answer
            return {
              answers: [...state.answers, { questionId, selectedOption }]
            };
          }
        });
      },

      nextQuestion: () => {
        set((state) => ({
          currentQuestionIndex: Math.min(state.currentQuestionIndex + 1, 4)
        }));
      },

      previousQuestion: () => {
        set((state) => ({
          currentQuestionIndex: Math.max(state.currentQuestionIndex - 1, 0)
        }));
      },

      goToQuestion: (index: number) => {
        set({ currentQuestionIndex: index });
      },

      submitQuiz: (questions: Question[]) => {
        const state = get();
        const results: QuizResult[] = [];
        let totalScore = 0;
        let maxScore = 0;

        questions.forEach((question) => {
          const userAnswer = state.answers.find(
            (answer) => answer.questionId === question.id
          );
          
          maxScore += question.points;
          
          if (userAnswer) {
            const isCorrect = userAnswer.selectedOption === question.correctAnswer;
            if (isCorrect) {
              totalScore += question.points;
            }
            
            results.push({
              questionId: question.id,
              isCorrect,
              selectedOption: userAnswer.selectedOption,
              correctOption: question.correctAnswer,
              points: isCorrect ? question.points : 0
            });
          }
        });

        set({
          isSubmitted: true,
          results,
          totalScore,
          maxScore
        });
      },

      resetQuiz: () => {
        set({
          currentQuestionIndex: 0,
          answers: [],
          isSubmitted: false,
          results: [],
          totalScore: 0,
          maxScore: 0
        });
      }
    }),
    {
      name: 'quiz-storage',
      partialize: (state) => ({
        answers: state.answers,
        currentQuestionIndex: state.currentQuestionIndex
      })
    }
  )
);
