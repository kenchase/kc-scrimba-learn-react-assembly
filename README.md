# Assembly: End Game 🎮

A word-guessing game built with React where you must save the programming world from Assembly language dominance! Guess words correctly to keep beloved programming languages alive.

## 🎯 Game Overview

Assembly: End Game is a Hangman-style word guessing game with a programming twist. Players have 8 attempts to guess a random word. With each wrong guess, a programming language is eliminated from the world. Your mission: prevent Assembly from being the only language left!

## 🎓 About This Project

This is a course project from the Scrimba Learn React curriculum, but I coded it entirely from scratch following the project requirements. While the concept and design specifications were provided as part of the course, all the React components, game logic, state management, and styling were implemented by me as a learning exercise.

### Game Features

- **Progressive Language Loss**: Wrong guesses eliminate programming languages in order (HTML, CSS, JavaScript, React, etc.)
- **Victory Celebration**: Confetti animation when you win
- **Interactive Keyboard**: Click letters to make guesses
- **Visual Feedback**: Real-time status updates and color-coded responses
- **Accessibility**: Full keyboard navigation and screen reader support

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

## 🎮 How to Play

1. **Start the Game**: A random word is selected from the word bank
2. **Make Guesses**: Click letters on the virtual keyboard to guess
3. **Track Progress**: Watch as programming languages disappear with wrong guesses
4. **Win Condition**: Guess all letters in the word before Assembly takes over
5. **Lose Condition**: Make 8 wrong guesses and watch Assembly dominate
6. **New Game**: Click "New Game" button to start over after each round

## 🛠️ Technology Stack

- **React 19.1.1**: Frontend framework with hooks
- **Vite**: Build tool and development server
- **React Confetti**: Victory celebration animations
- **clsx**: Conditional CSS class management
- **ESLint**: Code linting and quality assurance

## 📁 Project Structure

```
src/
├── App.jsx                 # Main game component with state management
├── main.jsx               # React app entry point
├── index.css              # Global styles
├── utils.js               # Utility functions for game logic
├── components/
│   ├── TechChip.jsx       # Programming language chips display
│   ├── StatusButton.jsx   # Game status and feedback messages
│   └── KeyboardButton.jsx # Interactive keyboard buttons
└── data/
    ├── languages.js       # Programming languages data with styling
    └── words.js          # Word bank for the game (485+ words)
```

## 🎨 Key Components

### App.jsx

- Main game logic and state management
- Handles user interactions and game flow
- Manages guessed letters and game status

### TechChip Component

- Displays programming language badges
- Visual indication of eliminated languages
- Color-coded styling for each technology

### StatusButton Component

- Shows real-time game feedback
- Displays win/lose messages
- Provides encouraging or dramatic responses

### KeyboardButton Component

- Interactive letter selection
- Visual feedback for guessed letters
- Accessibility features for keyboard navigation

## 🎯 Game Logic

The game uses several key state variables:

- `currentWord`: The target word to guess
- `guessedLetters`: Array of letters already guessed
- `wrongGuessCount`: Number of incorrect guesses
- `isGameWon`: Boolean indicating victory
- `isGameLost`: Boolean indicating defeat

## 🚀 Available Scripts

- `npm run dev`: Start development server with hot reload
- `npm run build`: Build production-ready application
- `npm run preview`: Preview the production build locally
- `npm run lint`: Run ESLint for code quality checks

## 🎨 Styling

The game features custom CSS with:

- Responsive design for various screen sizes
- Smooth animations and transitions
- Color-coded feedback for game states
- Programming language themed color schemes

## 🔧 Customization

### Adding New Words

Edit `src/data/words.js` to add more words to the game bank.

### Modifying Languages

Update `src/data/languages.js` to change the programming languages, their colors, or add new ones.

### Adjusting Difficulty

Modify the maximum wrong guess count in `App.jsx` (currently set to `languages.length - 1`).

## 🤝 Contributing

This project is part of a Scrimba React course. Feel free to fork and experiment with new features!

## 📝 License

This project is for educational purposes as part of the Scrimba Learn React course.

---

**Save the programming world - one word at a time!** 💻✨
