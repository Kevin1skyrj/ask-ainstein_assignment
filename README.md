# Ainstein Quiz Application

A modern, responsive quiz application built with Next.js, featuring smooth animations and interactive UI components.

## Features

### Core Functionality
- **Interactive Quiz Flow**: 5 multiple-choice questions with smooth navigation
- **Progress Tracking**: Visual progress indicator with answered/current/pending states
- **Results Summary**: Detailed results with explanations and scoring
- **State Persistence**: Answers saved in localStorage (survives page refresh)

### UI/UX Excellence
- **Modern Design**: Clean, minimalist interface with thoughtful spacing
- **Smooth Animations**: Framer Motion powered transitions and micro-interactions
- **Responsive Design**: Mobile-first approach supporting screens down to 320px
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- **Brand Colors**: 
  - Primary Blue (#2563EB) for current progress
  - Emerald Green (#00B75F) for completed states
  - Supporting colors for feedback and states

### Micro-Interactions
- **Hover Effects**: Subtle scale and shadow changes on interactive elements
- **Selection Feedback**: Immediate visual response when choosing answers
- **Progress Animation**: Smooth fill animations for progress indicators
- **Button States**: Clear disabled, hover, and active states
- **Validation Feedback**: Shake animation for incomplete submissions

## Technical Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS for rapid, responsive design
- **Animations**: Framer Motion for smooth transitions
- **State Management**: Zustand with persistence middleware
- **Icons**: Lucide React for consistent iconography
- **TypeScript**: Full type safety throughout the application

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles and custom animations
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main page component
├── components/
│   ├── Quiz.tsx             # Main quiz orchestration
│   ├── QuestionCard.tsx     # Individual question display
│   ├── ProgressIndicator.tsx # Progress bar with step indicators
│   ├── Navigation.tsx       # Bottom navigation controls
│   └── Results.tsx          # Results summary and breakdown
├── data/
│   └── questions.ts         # Quiz questions and answers
└── store/
    └── quizStore.ts         # Zustand state management
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone [repository-url]
cd ask-ainstein_assignment
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Design Decisions

### Color Strategy
- **Blue (#2563EB)**: Used for current position/active states to indicate "where you are now"
- **Emerald (#00B75F)**: Used for completed states to indicate "success/done"
- **Gray tones**: Used for pending states and neutral elements

This prevents confusion between progress position and completion status.

### Responsive Breakpoints
- **Mobile**: 320px - 767px (optimized for small screens)
- **Tablet**: 768px - 1023px (medium screens)
- **Desktop**: 1024px+ (large screens)

### Animation Philosophy
- **Entrance**: Fade and slide effects for new content
- **Interaction**: Scale and color transitions for user feedback
- **Progress**: Smooth fills and transforms for status changes
- **Accessibility**: Respects `prefers-reduced-motion` setting

## Performance Optimizations

- **Code Splitting**: Automatic with Next.js App Router
- **Lazy Loading**: Components loaded as needed
- **Optimized Animations**: Hardware-accelerated transforms
- **Efficient State**: Minimal re-renders with Zustand
- **Asset Optimization**: Next.js built-in optimizations

## Browser Support

- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## Assignment Requirements Met

✅ **Modern UI**: Clean design with thoughtful spacing and typography  
✅ **Smooth Flow**: Progress indicators, validation, and clear results  
✅ **Mobile Responsive**: Works down to 320px with optimized layouts  
✅ **Micro-interactions**: Hover, focus, tap feedback throughout  
✅ **Code Quality**: Modular components, TypeScript, clean structure  
✅ **Attention to Detail**: Polished animations and user experience  
✅ **UX Planning**: Intuitive flow with clear visual hierarchy  

## License

This project is part of the Ainstein Frontend Internship Assignment.
