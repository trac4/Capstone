//scoring based off frequency analysis in here: https://blogs.sas.com/content/iml/2014/09/19/frequency-of-letters.html

export function scorer(word, freq) {
  let score = 0;

  for (let letters of word) {
    switch (letters) {
      case "e":
        score += 1;
        break;
      case "t":
      case "a":
      case "o":
      case "i":
      case "n":
        score += 1.5;
        break;
      case "s":
      case "r":
      case "h":
      case "l":
        score += 1.75;
        break;
      case "d":
      case "c":
      case "u":
      case "m":
        score += 2;
        break;
      case "f":
      case "p":
      case "g":
      case "w":
      case "y":
        score += 2.5;
        break;
      case "b":
      case "v":
        score += 3;
        break;
      case "x":
      case "j":
        score += 4.5;
        break;
      case "q":
      case "z":
        score += 8;
        break;
    }
  }
  return Number((score * (10 - freq)).toFixed(2));
}
