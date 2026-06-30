import React from "react";

import { sample } from "../../utils";
import { WORDS } from "../../data";
import GuessInput from "../GuessInput";
//import RenderGuesses from "../RenderGuesses";
import Guess from "../Guess";
import { checkGuess } from "../../game-helpers";

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [userGuess, setUserGuess] = React.useState([]);

  function handleUserGuess(guessInput) {
    const newGuess = {
      guessInput,
      id: crypto.randomUUID(),
      correction: checkGuess(guessInput, answer),
    };
    setUserGuess([...userGuess, newGuess]);
  }

  function checkWin() {
    let userWins;
    if (userGuess[userGuess.length - 1]?.guessInput === answer) {
      userWins = true;
    } else if (userGuess.length === 6) {
      userWins = false;
    }
    return userWins;
  }

  return (
    <>
      {/* <RenderGuesses userGuess={userGuess}></RenderGuesses> */}
      <Guess userGuess={userGuess}></Guess>

      <GuessInput
        handleUserGuess={handleUserGuess}
        checkWin={checkWin}
        answer={answer}
        guessCount={userGuess.length}
      ></GuessInput>
    </>
  );
}

export default Game;
