export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  points: number;
  difficulty: "Easy" | "Medium" | "Hard";
}

export const questions: Question[] = [
  {
    id: "q1",
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    correctAnswer: 2,
    explanation: "Paris is the capital and most populous city of France.",
    points: 2,
    difficulty: "Easy"
  },
  {
    id: "q2",
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 1,
    explanation: "Mars is often called the Red Planet due to its reddish appearance caused by iron oxide on its surface.",
    points: 2,
    difficulty: "Easy"
  },
  {
    id: "q3",
    question: "What is the largest mammal in the world?",
    options: ["African Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
    correctAnswer: 1,
    explanation: "The Blue Whale is the largest animal ever known to have lived on Earth, reaching lengths of up to 100 feet.",
    points: 3,
    difficulty: "Medium"
  },
  {
    id: "q4",
    question: "In which year did World War II end?",
    options: ["1944", "1945", "1946", "1947"],
    correctAnswer: 1,
    explanation: "World War II ended in 1945 with the surrender of Japan on September 2, 1945.",
    points: 3,
    difficulty: "Medium"
  },
  {
    id: "q5",
    question: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    correctAnswer: 2,
    explanation: "Au comes from the Latin word 'aurum', meaning gold. Silver is Ag from 'argentum'.",
    points: 4,
    difficulty: "Hard"
  }
];
