export function getFarewellText(language) {
  const options = [`Farewell, ${language}`, `Adios, ${language}`, `R.I.P., ${language}`, `We'll miss you, ${language}`, `Oh no, not ${language}!`, `${language} bites the dust`, `Gone but not forgotten, ${language}`, `The end of ${language} as we know it`, `Off into the sunset, ${language}`, `${language}, it's been real`, `${language}, your watch has ended`, `${language} has left the building`];

  const randomIndex = Math.floor(Math.random() * options.length);
  return options[randomIndex];
}

export function getRandomWord(words) {
  const wordCount = words.length;
  const randomWordKey = getRandomInteger(0, wordCount);
  const randomWord = words[randomWordKey];
  return randomWord;
}

function getRandomInteger(min = MIN_DIE_VALUE, max = MAX_DIE_VALUE) {
  min = Math.ceil(min); // Ensure min is an integer
  max = Math.floor(max); // Ensure max is an integer
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
