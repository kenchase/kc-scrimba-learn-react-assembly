import { clsx } from 'clsx';

const KeyboardButton = ({ letter, word, guesses, disabled, onClick, ...rest }) => {
  const guessRight = word.includes(letter) && guesses.includes(letter);
  const guessWrong = !word.includes(letter) && guesses.includes(letter);

  return (
    <button
      className={clsx('btn', 'keyboard__btn', guessRight && 'keyboard__btn-right', guessWrong && 'keyboard__btn-wrong')}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {letter.toUpperCase()}
    </button>
  );
};

export default KeyboardButton;
