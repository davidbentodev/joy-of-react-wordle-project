import React from "react";

function RenderGuesses({ userGuess }) {
  return (
    <div className="guess-results">
      {userGuess.map(({ guessInput: guess, id }) => (
        <p className="guess" key={id}>
          {guess}
        </p>
      ))}
    </div>
  );
}

export default RenderGuesses;
