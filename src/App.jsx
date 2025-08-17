import { useState } from 'react';
import { clsx } from 'clsx';
import Confetti from 'react-confetti';

// Data
import { languages } from './data/languages';
import { words } from './data/words';

// Utilities
import { getFarewellText, getRandomWord } from './utils';

// Components
import TechChip from './components/TechChip';
import StatusButton from './components/StatusButton';
import KeyboardButton from './components/KeyboardButton';

function App() {
  // State Values
  const [currentWord, setCurrentWord] = useState(() => getRandomWord(words));
  const [guessedLetters, setGuessedLetters] = useState([]);

  // Effects

  // Derived Values
  const wrongGuessCount = guessedLetters.filter((letter) => !currentWord.includes(letter)).length;

  const isGameWon = currentWord.split('').every((letter) => guessedLetters.includes(letter));
  const isGameLost = wrongGuessCount >= languages.length - 1; // The last item (Assembly) must always remain available or the world won't have any programming languages left.
  const isGameOver = isGameWon || isGameLost;

  const lastGuessedLetter = guessedLetters.length > 0 ? guessedLetters[guessedLetters.length - 1] : false;
  const isCorrectGuess = lastGuessedLetter && !isGameOver ? currentWord.includes(lastGuessedLetter) : false;
  const isIncorrectGuess = lastGuessedLetter && !isGameOver ? !currentWord.includes(lastGuessedLetter) : false;

  // Static Values
  const alphabet = 'abcdefghijklmnopqrstuvwxyz';

  // Functions

  function handleKeyClick(e) {
    const letter = e.target.textContent.toLowerCase();
    setGuessedLetters((prevArr) => {
      if (prevArr.includes(letter)) {
        return [...prevArr];
      } else {
        return [...prevArr, letter];
      }
    });
  }

  function handleKNewGameClick(e) {
    console.log(e.target.textContent);
    setCurrentWord(() => getRandomWord(words));
    setGuessedLetters([]);
  }

  return (
    <>
      <main className="main stack">
        {isGameWon && <Confetti />}
        <header className="header">
          <h1 className="header__title">Assembly: End Game</h1>
          <div className="header__text">
            <p>Guess the word in under 8 attempts to keep the programming world safe from Assembly!</p>
          </div>
        </header>
        <section
          role="status"
          aria-live="polite"
          className={clsx('status', isCorrectGuess && 'status-right', isIncorrectGuess && 'status-wrong', isGameWon && 'status-win', isGameLost && 'status-lose')}
        >
          {isCorrectGuess && <StatusButton text={`${lastGuessedLetter} is correct`} />}

          {isIncorrectGuess && <StatusButton text={getFarewellText(languages[wrongGuessCount - 1].name)} />}

          {isGameWon && (
            <StatusButton
              title="You win!"
              text="Well done! 🎉"
            />
          )}
          {isGameLost && (
            <StatusButton
              title="Game over!"
              text="You lose! Better start learning Assembly 😭"
            />
          )}
        </section>
        <section className="tech-chips">
          <ul className="tech-chips__list">
            {languages.map((lang, index) => (
              <TechChip
                lang={lang}
                key={lang.name}
                className={clsx('tech-chips__list-item', wrongGuessCount > index && 'lost')}
              />
            ))}
          </ul>
        </section>
        <section className="letters">
          {currentWord.split('').map((letter, key) => (
            <span
              key={key}
              className={clsx('letter', isGameLost && guessedLetters.includes(letter) && 'letter--lost')}
            >
              {isGameLost ? letter.toUpperCase() : guessedLetters.includes(letter) && letter.toUpperCase()}
            </span>
          ))}
        </section>
        <section className="keyboard">
          {alphabet.split('').map((letter, key) => (
            <KeyboardButton
              key={key}
              letter={letter}
              word={currentWord}
              guesses={guessedLetters}
              onClick={handleKeyClick}
              disabled={isGameOver}
              aria-label={`Letter ${letter}`}
              aria-disabled={guessedLetters.includes(letter)}
            />
          ))}
        </section>
        {isGameOver && (
          <button
            className="btn new-game-btn"
            onClick={handleKNewGameClick}
          >
            New Game
          </button>
        )}
      </main>
    </>
  );
}

export default App;
